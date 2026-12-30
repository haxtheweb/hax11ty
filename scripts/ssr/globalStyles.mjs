// Vendored, unmodified apart from this header, from
// https://github.com/haxtheweb/haxcms-nodejs/blob/a3b92318c355013f3e770b232d6407f2c0fe5614/src/lib/ssr/globalStyles.mjs
// (Apache-2.0, same as this repository). The kit is not in a published
// @haxtheweb/haxcms-nodejs yet. When it ships, delete scripts/ssr/ kit files
// and import it from the package instead.
/**
 * @description The page-level stylesheet for server-rendered output, emitted
 * once per page: the primitive-tag rules (primitives.mjs) followed by the
 * design system's global sheet.
 *
 * In the browser the design system manager puts that sheet on the document
 * from JavaScript. Under Lit SSR there is no document.body, so it never
 * arrives and every `--ddd-*` custom property a shadow root reads is undefined
 * until the page hydrates. Emitting it here gives rendered and shell elements
 * their tokens (colour, spacing, type) without JavaScript, and custom
 * properties inherit into every shadow root, so one copy serves the page.
 *
 * The caller supplies the design system's styles (lit CSSResults, strings or
 * nested arrays of them), so this module depends on no element package. For
 * DDD that is `DDDAllStyles` from @haxtheweb/d-d-d/lib/DDDStyles.js for the
 * whole sheet the browser gets, or `DDDVariables` alone for only the tokens.
 */
import { SSR_PRIMITIVE_CSS } from "./primitives.mjs";

/**
 * @param {*} styles a string, an object with cssText (lit CSSResult), or
 *   arrays of those nested to any depth; anything else is ignored
 * @returns {string} the CSS text, in order
 */
export function cssTextOf(styles) {
  if (typeof styles === "string") {
    return styles;
  }
  if (Array.isArray(styles)) {
    return styles.map(cssTextOf).join("");
  }
  if (styles && typeof styles.cssText === "string") {
    return styles.cssText;
  }
  return "";
}

// what compactCss copies as it is: a quoted string, an unquoted url(), whose
// text may hold "/*", and an escape. A hex escape owns the one space after it.
const VERBATIM =
  /"[^"\\]*(?:\\[^][^"\\]*)*(?:"|$)|'[^'\\]*(?:\\[^][^'\\]*)*(?:'|$)|\burl\(\s*(?!["'\s])[^)\\]*(?:\\[^][^)\\]*)*(?:\)|$)|\\(?:[0-9a-f]{1,6}\s?|[^])/iy;
const COMMENT = /\/\*[^]*?(?:\*\/|$)/y;
const SPACE = /\s+/y;
// a comment beside one of these separates nothing
const DELIMITER = /[\s{};:,]/;

/**
 * @description Drop comments and collapse runs of whitespace in one pass,
 * leaving CSS that parses to the same rules. Quoted strings, url() and escapes
 * are copied as they are, so `content: "  "` keeps its spaces and a comment
 * marker inside a string is not treated as a comment. A comment that is all
 * that keeps two tokens apart stays, empty.
 * @param {string} css
 * @returns {string}
 */
export function compactCss(css) {
  const text = String(css || "");
  let out = "";
  let i = 0;
  // the last thing written is a collapsed space
  let spaced = true;
  const take = (pattern) => {
    pattern.lastIndex = i;
    const found = pattern.exec(text);
    if (!found) {
      return "";
    }
    i = pattern.lastIndex;
    return found[0];
  };
  while (i < text.length) {
    const kept = take(VERBATIM);
    if (kept) {
      out += kept;
      spaced = false;
    } else if (take(COMMENT)) {
      if (
        out &&
        i < text.length &&
        !spaced &&
        !DELIMITER.test(out[out.length - 1]) &&
        !DELIMITER.test(text[i])
      ) {
        out += "/**/";
      }
    } else if (take(SPACE)) {
      // a comment between two runs of whitespace leaves one space, not two
      if (!spaced) {
        out += " ";
        spaced = true;
      }
    } else {
      out += text[i];
      i += 1;
      spaced = false;
    }
  }
  return spaced ? out.trimEnd() : out;
}

/**
 * @param {*} [styles] the design system's global styles (see cssTextOf)
 * @param {{primitives?: boolean, compact?: boolean}} [options] primitives:
 *   start with the primitive-tag rules (default true); compact: drop comments
 *   and extra whitespace from the design system's CSS (default true)
 * @returns {string} CSS for one <style> or one .css file per page
 */
export function globalCss(styles, options = {}) {
  const system = cssTextOf(styles);
  // primitives first: where both style a tag, the design system wins
  return (
    (options.primitives === false ? "" : SSR_PRIMITIVE_CSS) +
    (options.compact === false ? system : compactCss(system))
  );
}

/**
 * @description Put the page-level stylesheet in front of server-rendered
 * markup. Emit it once per page, not once per element.
 * @param {string} markup rendered HTML
 * @param {string} css from globalCss()
 * @returns {string} the markup preceded by <style data-ssr-global>
 */
export function withGlobalStyles(markup, css) {
  // "</" cannot end the style element early; "<\/" reads the same in CSS
  const safe = String(css || "").replace(/<\//g, "<\\/");
  return `<style data-ssr-global>${safe}</style>${markup}`;
}
