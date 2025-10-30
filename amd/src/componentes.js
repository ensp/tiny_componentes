import {get_strings as getStrings} from 'core/str';
import {abrirDialogBoxes} from "./boxes";
import {abrirDialogAccordion} from "./accordion";
import {abrirDialogSlide} from "./slide";
import {abrirDialogSection} from "./section";
import {abrirDialogTema} from "./tema";
import {abrirDialogHero} from "./hero";
import {abrirDialogButton} from "./button";
import {abrirDialogGridBox} from "./gridBox";

/**
 *
 * @param {*} editor
 */
export async function abrirDialog(editor) {
    // Carregar todas as strings necessárias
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
                {
                    type: "button",
                    text: buttonSection,
                    name: "insereSection",
                },
                {
                    type: "button",
                    text: buttonBoxes,
                    name: "insereBoxes",
                },
                {
                    type: "button",
                    text: buttonSlideshow,
                    name: "insereSlide",
                },
                {
                    type: "button",
                    text: buttonAccordion,
                    name: "insereArcodeon",
                },
                {
                    type: "button",
                    text: buttonTheme,
                    name: "insereTema",
                },
                {
                    type: "button",
                    text: buttonDivider,
                    name: "insereHero",
                },
                {
                    type: "button",
                    text: buttonButton,
                    name: "insereButton",
                },
                {
                    type: "button",
                    text: buttonGridBox,
                    name: "insereGridBox",
                },
            ],
        },
        buttons: [{type: "cancel", text: buttonCancel}],
        onAction: (dialogApi, details) => {
            editor.windowManager.close();
            if (details.name === "insereBoxes") {
                abrirDialogBoxes(editor, false, null);
            }
            if (details.name === "insereArcodeon") {
                abrirDialogAccordion(editor, false, null);
            }
            if (details.name === "insereSlide") {
                abrirDialogSlide(editor, false, null);
            }
            if (details.name === "insereSection") {
                abrirDialogSection(editor, false, null, "abaixo");
            }
            if (details.name === "insereTema") {
                abrirDialogTema(editor);
            }
            if (details.name === "insereHero") {
                abrirDialogHero(editor, false, null, "abaixo");
            }
            if (details.name === "insereButton") {
                abrirDialogButton(editor, false, null);
            }
            if (details.name === "insereGridBox") {
                abrirDialogGridBox(editor, false, null);
            }
        },
    });
}

/**
 *
 * @param {*} editor
 */
export function removeComponente(editor) {
    const elementoParaRemover = editor.selection
        .getNode()
        .closest(".componentes");
    if (elementoParaRemover) {
        elementoParaRemover.remove();
    }
    let html = editor.getContent();
    editor.setContent(html);
}

/**
 *
 * @param {*} editor
 */
export function editarComponente(editor) {
    const elementoParaEditar = editor.selection
        .getNode()
        .closest(".componentes");
    if (elementoParaEditar) {
        if (elementoParaEditar.dataset.type === "boxes") {
            abrirDialogBoxes(editor, true, elementoParaEditar);
        }
        if (elementoParaEditar.dataset.type === "accordion") {
            abrirDialogAccordion(editor, true, elementoParaEditar);
        }
        if (elementoParaEditar.dataset.type === "section") {
            abrirDialogSection(editor, true, elementoParaEditar, "mesmo");
        }
        if (elementoParaEditar.dataset.type === "slide") {
            abrirDialogSlide(editor, true, elementoParaEditar);
        }
        if (elementoParaEditar.dataset.type === "hero") {
            abrirDialogHero(editor, true, elementoParaEditar);
        }
        if (elementoParaEditar.dataset.type === "button") {
            abrirDialogButton(editor, true, elementoParaEditar);
        }
        if (elementoParaEditar.dataset.type === "divisor") {
            abrirDialogHero(editor, true, elementoParaEditar);
        }
        if (elementoParaEditar.dataset.type === "gridBox") {
            abrirDialogGridBox(editor, true, elementoParaEditar);
        }
    }
}

/**
 * Move a Componente up
 * @param {*} editor
 * @param {*} direcao
 */
export function moverComponente(editor, direcao) {
    const elementoParaMover = editor.selection
        .getNode()
        .closest(".componentes");

    if (elementoParaMover) {
        if (direcao === "up" && elementoParaMover.previousElementSibling) {
            elementoParaMover.parentNode.insertBefore(
                elementoParaMover,
                elementoParaMover.previousElementSibling,
            );
        } else if (direcao === "down" && elementoParaMover.nextElementSibling) {
            elementoParaMover.parentNode.insertBefore(
                elementoParaMover.nextElementSibling,
                elementoParaMover,
            );
        } else {
            return;
        }
    }
    let html = editor.getContent();
    editor.setContent(html);
}
