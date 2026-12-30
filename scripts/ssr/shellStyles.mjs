// Vendored, unmodified apart from this header, from
// https://github.com/haxtheweb/haxcms-nodejs/blob/a3b92318c355013f3e770b232d6407f2c0fe5614/src/lib/ssr/shellStyles.mjs
// (Apache-2.0, same as this repository). The kit is not in a published
// @haxtheweb/haxcms-nodejs yet. When it ships, delete scripts/ssr/ kit files
// and import it from the package instead.
/**
 * @description First-paint styles for server-rendered shadow roots
 * (haxtheweb/issues#3406, #3431).
 *
 * Declarative shadow DOM can't share stylesheets, so Lit SSR writes an
 * element's whole style set into every shadow root it renders: a theme shell
 * repeated the design system's reset and color sheets in each element (about
 * 1 MB for haxtheweb.org's home page). An element may define a static
 * `ssrStyles` getter with the smaller set its first paint needs; the full
 * set arrives when it hydrates, as it always has. DDDSuper gives every DDD
 * element a default. Either set is written without comments and extra
 * whitespace, which were most of a published page's weight.
 *
 * The caller supplies @lit-labs/ssr's LitElementRenderer, so this module
 * depends on neither Lit nor @lit-labs/ssr:
 *
 *   import { LitElementRenderer } from "@lit-labs/ssr/lib/lit-element-renderer.js";
 *   const ShellRenderer = shellStylesRenderer(LitElementRenderer);
 *   render(template, { elementRenderers: [ShellRenderer] });
 */
import { compactCss } from "./globalStyles.mjs";

// written first in the shadow root of an element that renders into its own
// children; lightDomInPlace() takes that shadow root away again
export const LIGHT_DOM_MARKER = "<!--hax-ssr-light-dom-->";

/**
 * Whether a Lit element draws its template into its own children instead of
 * a shadow root (createRenderRoot() returns the element, as site-active-title
 * does so a theme's styles reach its heading). Lit SSR writes a shadow root
 * for every element, which put those templates where the theme's styles
 * can't reach them. Only an element whose class overrides createRenderRoot
 * is asked.
 * @param {HTMLElement} element
 * @returns {boolean}
 */
export function rendersInLightDom(element) {
  if (!element || typeof element.createRenderRoot !== "function") {
    return false;
  }
  // the first class in the chain that defines createRenderRoot, and
  // LitElement's own (the class that carries _$litElement$ itself)
  let owner = null;
  let lit = null;
  for (
    let proto = Object.getPrototypeOf(element);
    proto && proto !== Object.prototype;
    proto = Object.getPrototypeOf(proto)
  ) {
    if (
      owner === null &&
      Object.prototype.hasOwnProperty.call(proto, "createRenderRoot")
    ) {
      owner = proto;
    }
    if (
      proto.constructor &&
      Object.prototype.hasOwnProperty.call(proto.constructor, "_$litElement$")
    ) {
      lit = proto;
      break;
    }
  }
  if (owner === null || owner === lit) {
    return false;
  }
  try {
    return element.createRenderRoot() === element;
  } catch {
    return false;
  }
}

/**
 * Server-rendered markup with the shadow roots of light-DOM elements
 * (marked by shellStylesRenderer) unwrapped: their template becomes the
 * element's first children, as in the browser.
 * @param {string} html
 * @returns {string}
 */
export function lightDomInPlace(html) {
  let out = String(html || "");
  let at = out.indexOf(LIGHT_DOM_MARKER);
  while (at !== -1) {
    const open = out.lastIndexOf("<template", at);
    const openEnd = open === -1 ? -1 : out.indexOf(">", open);
    if (openEnd === -1 || openEnd + 1 !== at) {
      // not right after a shadow root's opening tag: just drop the marker
      out = out.slice(0, at) + out.slice(at + LIGHT_DOM_MARKER.length);
    } else {
      const close = matchingTemplateEnd(out, at + LIGHT_DOM_MARKER.length);
      if (close === -1) {
        out = out.slice(0, at) + out.slice(at + LIGHT_DOM_MARKER.length);
      } else {
        out =
          out.slice(0, open) +
          out.slice(at + LIGHT_DOM_MARKER.length, close) +
          out.slice(close + "</template>".length);
      }
    }
    at = out.indexOf(LIGHT_DOM_MARKER);
  }
  return out;
}

// the "</template>" that closes a template whose content starts at `from`
export function matchingTemplateEnd(html, from) {
  let depth = 1;
  let at = from;
  while (at < html.length) {
    const nextOpen = html.indexOf("<template", at);
    const nextClose = html.indexOf("</template>", at);
    if (nextClose === -1) {
      return -1;
    }
    if (nextOpen !== -1 && nextOpen < nextClose) {
      depth++;
      at = nextOpen + 9;
    } else {
      depth--;
      if (depth === 0) {
        return nextClose;
      }
      at = nextClose + 11;
    }
  }
  return -1;
}

/**
 * The CSS text of a list of styles: CSSResults (cssText), constructed
 * sheets (cssRules) or strings, nested arrays flattened, each once.
 * @param {Array} styles
 * @returns {string}
 */
export function shellCssText(styles) {
  const seen = new Set();
  let out = "";
  const walk = (list) => {
    for (const style of list) {
      if (Array.isArray(style)) {
        walk(style);
        continue;
      }
      if (!style || seen.has(style)) {
        continue;
      }
      seen.add(style);
      if (typeof style === "string") {
        out += style;
      } else if (typeof style.cssText === "string") {
        out += style.cssText;
      } else if (style.cssRules) {
        out += Array.from(style.cssRules)
          .map((rule) => rule.cssText)
          .join("");
      }
    }
  };
  walk(styles);
  return out;
}

/**
 * The first-paint styles an element class asks for, or null to keep the
 * full set (no ssrStyles, or it isn't a list).
 * @param {Function} ctor element class
 * @returns {Array|null}
 */
export function ssrStylesOf(ctor) {
  if (!ctor) {
    return null;
  }
  let styles;
  try {
    styles = ctor.ssrStyles;
  } catch {
    return null;
  }
  return Array.isArray(styles) ? styles : null;
}

// each class's last styles and what they compact to: a class writes the same
// ones into every shadow root it draws, on every page
const compacted = new WeakMap();

/**
 * @param {Function} ctor element class
 * @param {string} css its styles
 * @returns {string} the same rules without comments and extra whitespace
 */
function compactStylesOf(ctor, css) {
  const last = ctor && compacted.get(ctor);
  if (last && last.css === css) {
    return last.compact;
  }
  const compact = compactCss(css);
  if (ctor) {
    compacted.set(ctor, { css, compact });
  }
  return compact;
}

/**
 * A LitElementRenderer whose shadow roots carry each element's ssrStyles in
 * place of its full styles, after its template (where adopted stylesheets
 * sit in the browser's cascade). An element that renders into its own children
 * gets its shadow root marked instead (pass the output through
 * lightDomInPlace). Everything else (template, attributes, light DOM) is the
 * base renderer's.
 * @param {Function} LitElementRenderer from @lit-labs/ssr
 * @returns {Function} the renderer class to pass in elementRenderers
 */
export function shellStylesRenderer(LitElementRenderer) {
  return class ShellStylesRenderer extends LitElementRenderer {
    renderShadow(renderInfo) {
      const result = super.renderShadow(renderInfo);
      if (Array.isArray(result) && rendersInLightDom(this.element)) {
        // its template goes where the browser puts it, as children; its
        // styles never apply there (no shadow root to adopt them)
        const open = result.indexOf("<style>");
        const close = open === -1 ? -1 : result.indexOf("</style>", open);
        if (open !== -1 && close !== -1) {
          result.splice(open, close - open + 1);
        }
        result.unshift(LIGHT_DOM_MARKER);
        return result;
      }
      if (!Array.isArray(result)) {
        return result;
      }
      // the base renderer writes '<style>', each sheet's text, '</style>',
      // then the template. The element's styles go last instead: in the
      // browser they are adopted stylesheets, which come after every <style>
      // in the shadow root (such as one a light-DOM child renders), so a
      // first paint with them first resolved ties the other way. With
      // ssrStyles, those take the place of the full set.
      const open = result.indexOf("<style>");
      const close = open === -1 ? -1 : result.indexOf("</style>", open);
      let full = [];
      if (open !== -1 && close !== -1) {
        full = result.splice(open, close - open + 1).slice(1, -1);
      }
      const ctor = this.element && this.element.constructor;
      const shell = ssrStylesOf(ctor);
      const css = compactStylesOf(
        ctor,
        shell === null ? full.join("") : shellCssText(shell),
      );
      if (css) {
        result.push("<style>", css, "</style>");
      }
      return result;
    }
  };
}
