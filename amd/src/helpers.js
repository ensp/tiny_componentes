/**
 * Shared utility helpers for tiny_componentes.
 *
 * Centralises logic that is common across multiple component modules:
 *  - DOM-based component insertion with position awareness
 *  - Safe HTML / URL sanitisation
 *  - Cursor normalisation after insertion
 *
 * @module tiny_componentes/helpers
 * @package    tiny_componentes
 * @copyright  2025 CDEAD ENSP FIOCRUZ
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

/**
 * Allowed URL protocols for href attributes.
 * Any URL whose protocol is NOT in this list will be rejected.
 *
 * @type {string[]}
 */
const ALLOWED_PROTOCOLS = ["https:", "http:", "mailto:", "tel:"];

/**
 * Sanitises a URL intended for use in an href attribute.
 *
 * Blocks dangerous protocols such as `javascript:` and `data:` by returning
 * an empty string for any URL that does not start with an allowed protocol.
 * Relative paths (starting with `/`, `./`, `../`, or no scheme) are also
 * allowed as they do not carry an explicit protocol risk.
 *
 * @param {string} url - Raw URL value coming from user input.
 * @returns {string} Safe URL or empty string.
 */
export function sanitizeHref(url) {
    if (!url || typeof url !== "string") {
        return "";
    }
    const trimmed = url.trim();
    if (trimmed === "") {
        return "";
    }
    // Allow relative URLs (no scheme).
    if (
        trimmed.startsWith("/") ||
        trimmed.startsWith("./") ||
        trimmed.startsWith("../") ||
        trimmed.startsWith("#")
    ) {
        return trimmed;
    }
    try {
        const parsed = new URL(trimmed);
        if (ALLOWED_PROTOCOLS.includes(parsed.protocol)) {
            return trimmed;
        }
    } catch {
        // URL constructor threw — not a valid absolute URL; treat as unsafe.
    }
    return "";
}

/**
 * Escapes a plain-text string so it is safe to embed inside HTML markup.
 *
 * Use this whenever user-supplied text must appear as visible content inside
 * an element that will be set via innerHTML.  Prefer `textContent` where
 * possible; use this helper only when the surrounding HTML template requires
 * innerHTML.
 *
 * @param {string} text - Raw user-supplied string.
 * @returns {string} HTML-escaped string.
 */
export function escapeHtml(text) {
    if (!text || typeof text !== "string") {
        return "";
    }
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#x27;");
}

/**
 * Inserts a serialised HTML fragment into the editor body at the position
 * determined by `posicao`.
 *
 * This helper centralises the positioning logic that was previously duplicated
 * verbatim between `section.js` and `hero.js`.
 *
 * Supported values for `posicao`:
 *  - `"abaixo"`  — insert after the currently selected `.componentes` element,
 *                  or at the end of the body when nothing is selected.
 *  - `"acima"`   — insert before the currently selected `.componentes` element,
 *                  or at the beginning of the body when nothing is selected.
 *  - `"mesmo"`   — re-insert in place using `elementoAnterior` as a reference
 *                  sibling (used after editing an existing component).
 *  - any other   — append at the end of the body (safe fallback).
 *
 * @param {Object}      editor           - TinyMCE editor instance.
 * @param {string}      html             - Serialised outer HTML of the component.
 * @param {string}      [posicao="abaixo"] - Desired insertion position.
 * @param {Element|null} [elementoAnterior=null] - Reference sibling for "mesmo" mode.
 * @returns {void}
 */
export function insertComponent(
    editor,
    html,
    posicao = "abaixo",
    elementoAnterior = null,
) {
    const body = editor.getBody();
    const fragment = editor.dom.createFragment(html);

    if (posicao === "acima") {
        const currentSection = editor.selection
            .getNode()
            .closest(".componentes");

        if (currentSection) {
            body.insertBefore(fragment, currentSection);
        } else if (body.firstChild) {
            body.insertBefore(fragment, body.firstChild);
        } else {
            body.appendChild(fragment);
        }
    } else if (posicao === "mesmo" && elementoAnterior) {
        if (elementoAnterior.nextSibling) {
            body.insertBefore(fragment, elementoAnterior.nextSibling);
        } else {
            body.appendChild(fragment);
        }
    } else if (posicao === "abaixo") {
        const currentSection = editor.selection
            .getNode()
            .closest(".componentes");

        if (currentSection) {
            if (currentSection.nextSibling) {
                body.insertBefore(fragment, currentSection.nextSibling);
            } else {
                body.appendChild(fragment);
            }
        } else {
            body.appendChild(fragment);
        }
    } else {
        body.appendChild(fragment);
    }

    // Move cursor to the end of the inserted content.
    editor.selection.select(body, true);
    editor.selection.collapse(false);
}

/**
 * Notifies TinyMCE that the editor content changed without the expensive
 * getContent/setContent round-trip.
 *
 * Prefer this over the pattern `editor.setContent(editor.getContent())` which
 * re-serialises the entire document and resets undo history.
 *
 * @param {Object} editor - TinyMCE editor instance.
 * @returns {void}
 */
export function notifyContentChanged(editor) {
    editor.undoManager.add();
    editor.fire("change");
}
