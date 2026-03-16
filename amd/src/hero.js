import {get_strings as getStrings} from 'core/str';
import {insertComponent} from './helpers';

/**
 *
 * @param {*} editor
 * @param {*} edicao
 * @param {*} elemento
 * @param {*} posicaoDefault - posição padrão para uma nova seção ('acima', 'abaixo', ou 'mesmo')
 */
export async function abrirDialogHero(
    editor,
    edicao,
    elemento,
    posicaoDefault = "abaixo",
) {
    const strings = await getStrings([
        {key: 'dialog_hero',           component: 'tiny_componentes'},
        {key: 'label_backgroundcolor', component: 'tiny_componentes'},
        {key: 'label_backgroundimage', component: 'tiny_componentes'},
        {key: 'label_sectionposition', component: 'tiny_componentes'},
        {key: 'position_below',        component: 'tiny_componentes'},
        {key: 'position_above',        component: 'tiny_componentes'},
        {key: 'button_cancel',         component: 'tiny_componentes'},
        {key: 'button_insert',         component: 'tiny_componentes'},
    ]);
    const [dialogTitle, labelBgColor, labelBgImage, labelPosition, posBelow, posAbove, buttonCancel, buttonInsert] = strings;

    let color;

    let bgImage;
    let elementoAnterior = null; // Store the previous element for positioning

    if (edicao) {
        color = elemento.dataset.color;
        bgImage = elemento.dataset.bgImage || "";
        // Store the previous sibling for reference when re-inserting
        elementoAnterior = elemento.previousElementSibling;
    } else {
        color = "";
        bgImage = "";
    }

    const initialPosicao = edicao ? "mesmo" : posicaoDefault;
    const initialData = {
        colorinput: color || "",
        posicao: initialPosicao, // Default position value
    };
    if (bgImage && bgImage.trim() !== "") {
        initialData.src = {value: bgImage};
    }

    let dialogItems = [
        {
            type: "colorinput",
            name: "colorinput",
            label: labelBgColor,
            enabled: true,
        },
        {
            type: "urlinput",
            name: "src",
            filetype: "image",
            label: labelBgImage,
            enabled: true,
        },
    ];

    if (!edicao && posicaoDefault === "abaixo") {
        dialogItems.push({
            type: "selectbox", // Using selectbox instead of radio
            name: "posicao",
            label: labelPosition,
            items: [
                {text: posBelow, value: "abaixo"},
                {text: posAbove, value: "acima"},
            ],
        });
    }

    editor.windowManager.open({
        title: dialogTitle,
        body: {
            type: "panel",
            items: dialogItems,
        },
        initialData: initialData,
        buttons: [
            {
                type: "cancel",
                text: buttonCancel,
            },
            {
                type: "submit",
                text: buttonInsert,
                primary: true,
            },
        ],
        onSubmit: (api) => {
            const data = api.getData();
            const color = data.colorinput;

            const bgImageData = data.src;
            let bgImage = "";

            if (typeof bgImageData === "string") {
                bgImage = bgImageData;
            } else if (
                bgImageData &&
                typeof bgImageData === "object" &&
                bgImageData.value
            ) {
                bgImage = bgImageData.value;
            }

            let posicao = edicao ? "mesmo" : data.posicao || posicaoDefault;
            if (edicao) {
                elemento.remove();
            }

            criaSection(editor, color, bgImage, posicao, elementoAnterior);
            api.close();
        },
    });
}

/**
 *
 * @param {*} editor
 * @param {*} color
 * @param {*} bgImage
 * @param {*} posicao - 'acima', 'abaixo', ou 'mesmo' para posicionamento
 * @param {*} elementoAnterior - elemento de referência para posicionamento
 *
 */
function criaSection(
    editor,
    color,
    bgImage,
    posicao = "abaixo",
    elementoAnterior = null,
) {
    const div = document.createElement("div");
    div.classList.add("componentes");
    div.dataset.type = "hero";
    div.dataset.color = color;
    div.dataset.bgImage = bgImage || "";
    let css = `
        width: 100%;
        padding-top: 20px;
        padding-bottom: 0px;
        height: 300px;
        background-color: ${color};
    `;
    // Add background image if provided
    if (bgImage && bgImage.trim() !== "") {
        css += `
        background-image: url('${bgImage}');
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
        `;
    }
    div.style.cssText = css;

    insertComponent(editor, div.outerHTML, posicao, elementoAnterior);
}
