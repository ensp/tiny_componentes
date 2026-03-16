import {get_strings as getStrings} from 'core/str';
import {abrirDialogBoxes} from "./boxes";
import {abrirDialogAccordion} from "./accordion";
import {abrirDialogSlide} from "./slide";
import {abrirDialogSection} from "./section";
import {abrirDialogTema} from "./tema";
import {abrirDialogHero} from "./hero";
import {abrirDialogButton} from "./button";
import {abrirDialogGridBox} from "./gridbox";
import {notifyContentChanged} from "./helpers";

/**
 * Map of component data-type identifiers to their edit dialog functions.
 * Add new components here to register them with the edit dispatcher.
 *
 * @type {Map<string, Function>}
 */
const EDIT_HANDLERS = new Map([
    ["boxes",    (editor, el) => abrirDialogBoxes(editor, true, el)],
    ["accordion",(editor, el) => abrirDialogAccordion(editor, true, el)],
    ["section",  (editor, el) => abrirDialogSection(editor, true, el, "mesmo")],
    ["slide",    (editor, el) => abrirDialogSlide(editor, true, el)],
    ["hero",     (editor, el) => abrirDialogHero(editor, true, el)],
    ["button",   (editor, el) => abrirDialogButton(editor, true, el)],
    ["gridBox",  (editor, el) => abrirDialogGridBox(editor, true, el)],
]);

/**
 * Opens the main component picker dialog.
 *
 * @param {Object} editor - TinyMCE editor instance
 * @returns {Promise<void>}
 */
export async function abrirDialog(editor) {
    const strings = await getStrings([
        {key: 'dialog_componentes', component: 'tiny_componentes'},
        {key: 'button_section', component: 'tiny_componentes'},
        {key: 'button_boxes', component: 'tiny_componentes'},
        {key: 'button_slideshow', component: 'tiny_componentes'},
        {key: 'button_accordion', component: 'tiny_componentes'},
        {key: 'button_theme', component: 'tiny_componentes'},
        {key: 'button_divider', component: 'tiny_componentes'},
        {key: 'button_button', component: 'tiny_componentes'},
        {key: 'button_gridbox', component: 'tiny_componentes'},
        {key: 'button_cancel', component: 'tiny_componentes'},
    ]);

    const [
        dialogTitle,
        buttonSection,
        buttonBoxes,
        buttonSlideshow,
        buttonAccordion,
        buttonTheme,
        buttonDivider,
        buttonButton,
        buttonGridBox,
        buttonCancel,
    ] = strings;

    editor.windowManager.open({
        title: dialogTitle,
        body: {
            type: "panel",
            items: [
                {type: "button", text: buttonSection,   name: "insereSection"},
                {type: "button", text: buttonBoxes,     name: "insereBoxes"},
                {type: "button", text: buttonSlideshow, name: "insereSlide"},
                {type: "button", text: buttonAccordion, name: "insereAcordeon"},
                {type: "button", text: buttonTheme,     name: "insereTema"},
                {type: "button", text: buttonDivider,   name: "insereHero"},
                {type: "button", text: buttonButton,    name: "insereButton"},
                {type: "button", text: buttonGridBox,   name: "insereGridBox"},
            ],
        },
        buttons: [{type: "cancel", text: buttonCancel}],
        onAction: (dialogApi, details) => {
            editor.windowManager.close();
            switch (details.name) {
                case "insereBoxes":
                    abrirDialogBoxes(editor, false, null);
                    break;
                case "insereAcordeon":
                    abrirDialogAccordion(editor, false, null);
                    break;
                case "insereSlide":
                    abrirDialogSlide(editor, false, null);
                    break;
                case "insereSection":
                    abrirDialogSection(editor, false, null, "abaixo");
                    break;
                case "insereTema":
                    abrirDialogTema(editor);
                    break;
                case "insereHero":
                    abrirDialogHero(editor, false, null, "abaixo");
                    break;
                case "insereButton":
                    abrirDialogButton(editor, false, null);
                    break;
                case "insereGridBox":
                    abrirDialogGridBox(editor, false, null);
                    break;
            }
        },
    });
}

/**
 * Removes the component that currently contains the cursor.
 *
 * @param {Object} editor - TinyMCE editor instance
 * @returns {void}
 */
export function removeComponente(editor) {
    const elementoParaRemover = editor.selection
        .getNode()
        .closest(".componentes");
    if (elementoParaRemover) {
        elementoParaRemover.remove();
        notifyContentChanged(editor);
    }
}

/**
 * Opens the edit dialog for the component that currently contains the cursor.
 *
 * @param {Object} editor - TinyMCE editor instance
 * @returns {void}
 */
export function editarComponente(editor) {
    const elementoParaEditar = editor.selection
        .getNode()
        .closest(".componentes");
    if (!elementoParaEditar) {
        return;
    }
    const handler = EDIT_HANDLERS.get(elementoParaEditar.dataset.type);
    if (handler) {
        handler(editor, elementoParaEditar);
    }
}

/**
 * Moves the component that currently contains the cursor up or down.
 *
 * @param {Object} editor  - TinyMCE editor instance
 * @param {string} direcao - Direction: "up" or "down"
 * @returns {void}
 */
export function moverComponente(editor, direcao) {
    const elementoParaMover = editor.selection
        .getNode()
        .closest(".componentes");

    if (!elementoParaMover) {
        return;
    }

    if (direcao === "up" && elementoParaMover.previousElementSibling) {
        elementoParaMover.parentNode.insertBefore(
            elementoParaMover,
            elementoParaMover.previousElementSibling,
        );
        notifyContentChanged(editor);
    } else if (direcao === "down" && elementoParaMover.nextElementSibling) {
        elementoParaMover.parentNode.insertBefore(
            elementoParaMover.nextElementSibling,
            elementoParaMover,
        );
        notifyContentChanged(editor);
    }
}
