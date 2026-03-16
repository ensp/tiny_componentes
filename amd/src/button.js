import {get_strings as getStrings} from 'core/str';
import {sanitizeHref, escapeHtml} from './helpers';

/**
 *
 * @param {*} editor
 * @param {*} edicao
 * @param {*} elemento
 */
export async function abrirDialogButton(editor, edicao, elemento) {
    // Carregar todas as strings necessárias
    const strings = await getStrings([
        {key: 'dialog_button', component: 'tiny_componentes'},
        {key: 'label_backgroundcolor', component: 'tiny_componentes'},
        {key: 'label_fontcolor', component: 'tiny_componentes'},
        {key: 'label_link', component: 'tiny_componentes'},
        {key: 'label_content', component: 'tiny_componentes'},
        {key: 'button_cancel', component: 'tiny_componentes'},
        {key: 'button_insert', component: 'tiny_componentes'},
        {key: 'default_clickhere', component: 'tiny_componentes'},
    ]);

    const [
        dialogTitle,
        labelBackgroundColor,
        labelFontColor,
        labelLink,
        labelContent,
        buttonCancel,
        buttonInsert,
        defaultClickHere,
    ] = strings;

    let color;
    let fontColor;
    let conteudo;
    let link;
    if (edicao) {
        color = elemento.dataset.color;
        fontColor = elemento.dataset.fontColor;
        conteudo = elemento.dataset.conteudo;
        link = elemento.dataset.link;
    } else {
        color = "";
        fontColor = "";
        link = "";
        conteudo = defaultClickHere;
    }
    editor.windowManager.open({
        title: dialogTitle,
        body: {
            type: "panel",
            items: [
                {
                    type: "colorinput",
                    name: "colorinput",
                    label: labelBackgroundColor,
                    enabled: true,
                },
                {
                    type: "colorinput",
                    name: "fontcolorinput",
                    label: labelFontColor,
                    enabled: true,
                },
                {
                    type: "input",
                    name: "link",
                    label: labelLink,
                    enabled: true,
                },
                {
                    type: "input",
                    name: "conteudo",
                    label: labelContent,
                    enabled: true,
                },
            ],
        },
        initialData: {
            colorinput: color,
            fontcolorinput: fontColor,
            link: link,
            conteudo: conteudo,
        },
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
            const fontColor = data.fontcolorinput;
            const link = data.link;
            const conteudo = data.conteudo;
            if (edicao) {
                elemento.remove();
            }
            criaButton(editor, color, fontColor, conteudo, link);

            api.close();
        },
    });
}

/**
 *
 * @param {*} editor
 * @param {*} color
 * @param {*} fontColor
 * @param {*} conteudo
 * @param {*} link
 */
function criaButton(editor, color, fontColor, conteudo, link) {
    const div = document.createElement("div");
    div.classList.add("componentes");
    div.dataset.type = "button";
    div.dataset.color = color;
    div.dataset.fontColor = fontColor;
    div.dataset.link = link;
    div.dataset.conteudo = conteudo;
    const safeLink = sanitizeHref(link);
    div.innerHTML =
        `<a href="${safeLink}" style="margin: 10px; display: inline-block; ` +
        `background-color: ${color}; color: ${fontColor}; border: 0px; padding: 4px; ` +
        `border-radius: 10px">${escapeHtml(conteudo)}</a>`;

    const html = div.outerHTML;
    editor.insertContent(html + "<br/>");
}
