// Vendored, unmodified apart from this header, from
// https://github.com/haxtheweb/haxcms-nodejs/blob/b6244e27e84466fc5010d8db81a217115efa8b89/src/lib/ssr/replaceTags.mjs
// (Apache-2.0, same as this repository). The kit is not in a published
// @haxtheweb/haxcms-nodejs yet. When it ships, delete scripts/ssr/ kit files
// and import it from the package instead.
/**
 * @description replace-tag on the server (haxtheweb/issues#3431).
 *
 * Themes put parts of their layout behind replace-tag (the site menu, for
 * one: <replace-tag with="site-menu" import-method="view">), which turns
 * into the element it names once that element's code loads in the browser.
 * A server render has no such step, so a drawn theme came without those
 * parts and moved when they arrived. Here the element replace-tag names is
 * drawn in its place, as replace-tag would leave it:
 *
 *   - replaceTagRenderer() matches replace-tag, and when the element it
 *     names is defined on the server, writes a marked shadow root holding
 *     that element (its attributes are replace-tag's, as in the browser)
 *   - replaceTagsInPlace() then puts the element where replace-tag was,
 *     with replace-tag's children as its own
 *
 * An element that isn't defined yet is reported to the caller (wanted()),
 * which can load it and render again; until then replace-tag is written as
 * it always was. import-only replace-tags draw nothing, as in the browser.
 *
 * The caller passes @lit-labs/ssr's FallbackRenderer and renderValue and
 * lit's static html and unsafeStatic, so this module depends on neither.
 */
import { matchingTemplateEnd } from "./shellStyles.mjs";

const MARKER_START = "<!--hax-ssr-replace-tag:";
const MARKER_END = "-->";
// a custom element name: lowercase, starts with a letter, has a dash
const ELEMENT_NAME = /^[a-z][a-z0-9._]*-[a-z0-9._-]*$/;
// attribute names written back out: name characters only
const ATTRIBUTE_NAME = /^[a-z_:][a-z0-9_.:-]*$/;
// what may follow the drawn element in its shadow root: Lit's comments
const ONLY_COMMENTS = /^(?:\s|<!--(?:[^-]|-(?!->))*-->)*$/;
// replace-tag's own attributes, which the element it becomes doesn't get
const OWN_ATTRIBUTES = new Set([
  "with",
  "import-method",
  "import-only",
  "importing-text",
  "laser-loader",
]);

const escapeAttribute = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

/**
 * The element a replace-tag names, if it can be drawn in its place: a valid
 * custom element name, not import-only. "" otherwise.
 * @param {Object} attributes replace-tag's attributes, by lowercase name
 * @returns {string}
 */
export function replaceTagTarget(attributes) {
  if (!attributes || "import-only" in attributes) {
    return "";
  }
  const tag = String(attributes.with || "")
    .trim()
    .toLowerCase();
  return ELEMENT_NAME.test(tag) && tag !== "replace-tag" ? tag : "";
}

/**
 * @param {Object} deps { FallbackRenderer, renderValue, html, unsafeStatic }
 * @param {Object} [options]
 * @param {Function} [options.wanted] called with a tag replace-tag names
 *   that isn't defined on the server
 * @returns {Function} an element renderer class for elementRenderers
 */
export function replaceTagRenderer(deps, options = {}) {
  const { FallbackRenderer, renderValue, html, unsafeStatic } = deps;
  const wanted =
    typeof options.wanted === "function" ? options.wanted : () => {};
  return class ReplaceTagRenderer extends FallbackRenderer {
    static matchesClass(_ceClass, tagName) {
      return tagName === "replace-tag";
    }
    renderShadow(renderInfo) {
      const attributes = this._attributes || {};
      const tag = replaceTagTarget(attributes);
      if (!tag) {
        return undefined;
      }
      if (!globalThis.customElements.get(tag)) {
        wanted(tag);
        return undefined;
      }
      let written = "";
      for (const [name, value] of Object.entries(attributes)) {
        if (OWN_ATTRIBUTES.has(name) || !ATTRIBUTE_NAME.test(name)) {
          continue;
        }
        written +=
          value === "" || value === undefined || value === null
            ? ` ${name}`
            : ` ${name}="${escapeAttribute(value)}"`;
      }
      const element = unsafeStatic(tag);
      const template = html`<${element}${unsafeStatic(written)}></${element}>`;
      return [
        MARKER_START + tag + MARKER_END,
        () => renderValue(template, renderInfo),
      ];
    }
  };
}

// the "</replace-tag>" that closes the replace-tag whose content starts at
// `from`, counting replace-tags inside it
function matchingReplaceTagEnd(html, from) {
  let depth = 1;
  let at = from;
  while (at < html.length) {
    const nextOpen = html.indexOf("<replace-tag", at);
    const nextClose = html.indexOf("</replace-tag>", at);
    if (nextClose === -1) {
      return -1;
    }
    if (nextOpen !== -1 && nextOpen < nextClose) {
      depth++;
      at = nextOpen + 12;
    } else {
      depth--;
      if (depth === 0) {
        return nextClose;
      }
      at = nextClose + 14;
    }
  }
  return -1;
}

/**
 * Markup with each replace-tag that replaceTagRenderer drew turned into the
 * element it drew, replace-tag's children moved inside that element. A
 * marker whose surroundings aren't as expected is dropped and the
 * replace-tag left as written.
 * @param {string} html
 * @returns {string}
 */
export function replaceTagsInPlace(html) {
  let out = String(html || "");
  // last first: one inside another replace-tag's children is done before it
  let at = out.lastIndexOf(MARKER_START);
  while (at !== -1) {
    const markerEnd = out.indexOf(MARKER_END, at + MARKER_START.length);
    const tag =
      markerEnd === -1
        ? ""
        : out.substring(at + MARKER_START.length, markerEnd);
    const contentStart = markerEnd + MARKER_END.length;
    const templateOpen = out.lastIndexOf("<template", at);
    const templateOpenEnd =
      templateOpen === -1 ? -1 : out.indexOf(">", templateOpen);
    const hostOpen =
      templateOpen === -1 ? -1 : out.lastIndexOf("<replace-tag", templateOpen);
    const hostOpenEnd = hostOpen === -1 ? -1 : out.indexOf(">", hostOpen);
    const templateClose =
      markerEnd === -1 ? -1 : matchingTemplateEnd(out, contentStart);
    const hostClose =
      templateClose === -1
        ? -1
        : matchingReplaceTagEnd(out, templateClose + "</template>".length);
    const drawn =
      templateClose === -1 ? "" : out.substring(contentStart, templateClose);
    const elementClose = drawn.lastIndexOf("</" + tag + ">");
    if (
      !ELEMENT_NAME.test(tag) ||
      templateOpenEnd + 1 !== at ||
      hostOpenEnd + 1 !== templateOpen ||
      hostClose === -1 ||
      elementClose === -1 ||
      !ONLY_COMMENTS.test(
        drawn.substring(elementClose + ("</" + tag + ">").length),
      )
    ) {
      // leave this replace-tag as it was
      out =
        out.slice(0, at) +
        out.slice(markerEnd === -1 ? at + MARKER_START.length : contentStart);
    } else {
      const children = out.substring(
        templateClose + "</template>".length,
        hostClose,
      );
      out =
        out.slice(0, hostOpen) +
        drawn.substring(0, elementClose) +
        children +
        drawn.substring(elementClose) +
        out.slice(hostClose + "</replace-tag>".length);
    }
    at = out.lastIndexOf(MARKER_START, at - 1);
  }
  return out;
}
