import {get_strings as getStrings} from 'core/str';

/**
 *
 * @param {*} editor
 * @param {*} edicao
 * @param {*} elemento
 */
export async function abrirDialogBoxes(editor, edicao, elemento) {
    // Carregar todas as strings necessárias
    const strings = await getStrings([
        {key: 'dialog_boxes', component: 'tiny_componentes'},
        {key: 'label_numbercomponents', component: 'tiny_componentes'},
        {key: 'label_backgroundcolor', component: 'tiny_componentes'},
        {key: 'label_fontcolor', component: 'tiny_componentes'},
        {key: 'button_cancel', component: 'tiny_componentes'},
        {key: 'button_insert', component: 'tiny_componentes'},
        {key: 'error_invalidnumber', component: 'tiny_componentes'},
        {key: 'default_title', component: 'tiny_componentes'},
    ]);

    const [
        dialogTitle,
        labelNumberComponents,
        labelBackgroundColor,
        labelFontColor,
        buttonCancel,
        buttonInsert,
        errorInvalidNumber,
        defaultTitle,
    ] = strings;

    let quantidade;
    let color;
    let fontColor;
    let conteudo = [];
    if (edicao) {
        quantidade = elemento.dataset.quantidade;
        color = elemento.dataset.color;
        fontColor = elemento.dataset.fontColor;
        elemento.childNodes.forEach((child) => {
            conteudo.push(child.innerHTML);
        });
    } else {
        quantidade = "1";
        color = "";
        fontColor = "";
    }
    editor.windowManager.open({
        title: dialogTitle,
        body: {
            type: "panel",
            items: [
                {
                    type: "selectbox",
                    name: "numero",
                    label: labelNumberComponents,
                    enabled: true,
                    items: [
                        {value: "1", text: "1"},
                        {value: "2", text: "2"},
                        {value: "3", text: "3"},
                        {value: "4", text: "4"},
                        {value: "5", text: "5"},
                    ],
                },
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
            ],
        },
        initialData: {
            numero: quantidade,
            colorinput: color,
            fontcolorinput: fontColor,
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
            const numero = parseInt(data.numero, 10); // Converter para número inteiro
            const color = data.colorinput; // Obter a cor selecionada
            const fontColor = data.fontcolorinput; // Obter a cor selecionada
            if (!isNaN(numero)) {
                if (edicao) {
                    elemento.remove();
                }
                criaBoxes(editor, numero, color, fontColor, conteudo, defaultTitle);
            } else {
                // Mostrar mensagem de erro se o valor não for um número
                editor.windowManager.alert(errorInvalidNumber);
            }
            api.close();
        },
    });
}

/**
 *
 * @param {*} editor
 * @param {*} quantidade
 * @param {*} color
 * @param {*} fontColor
 * @param {*} conteudo
 * @param {*} defaultTitle
 */
function criaBoxes(editor, quantidade, color, fontColor, conteudo, defaultTitle) {
    const div = document.createElement("div");
    div.classList.add("componentes");
    // Add data info about the color, fontColor and isImage
    div.dataset.type = "boxes";
    div.dataset.quantidade = quantidade;
    div.dataset.color = color;
    div.dataset.fontColor = fontColor;
    let css = `
                    flex-wrap: nowrap; gap: 1%; justify-content: space-between;
                    display: flex;
                    width: 100%;`;
    div.style.cssText = css;
    const createCard = (title) => {
        const a = document.createElement("div");
        a.classList.add("component-card");
        a.style.cssText =
            `
                color: var(--preto);
                text-align: center;
                padding-top: 1.25rem;
                padding-left: 1.25rem;
                padding-right: 1.25rem;
                text-decoration: none;
                display: inline-block;
                flex: 1 1 calc( ${100 / quantidade} ) - 2%;);
                min-width: ${100 / quantidade - (quantidade > 1 ? 2 / quantidade : 0)}%;
                max-width: ${100 / quantidade - (quantidade > 1 ? 2 / quantidade : 0)}%;
                flex-grow: 1;
                background-color: ` +
            color +
            `;
                color: ` +
            fontColor +
            `;
                `;
        const label = document.createElement("div");
        if (title == defaultTitle) {
            label.style.cssText = `
                grid-column-gap: .625rem;
                grid-row-gap: .625rem;
                color: var(--cor1);
                text-wrap: balance;
                flex-flow: column;
                justify-content: flex-start;
                align-items: center;
                margin-bottom: 1rem;
                display: flex;
                `;
        } else {
            label.style.cssText = `
                margin : 0px;
                padding: 0px;
                `;
        }
        const text = document.createElement("div");
        // Content originates from existing editor HTML, not from raw user dialog input.
        text.innerHTML = title;
        label.appendChild(text);
        a.appendChild(label);
        return a;
    };
    let i = 0;
    if (conteudo.length > quantidade) {
        conteudo = conteudo.slice(0, quantidade);
    }
    if (conteudo.length < quantidade) {
        while (conteudo.length < quantidade) {
            conteudo.push(defaultTitle);
        }
    }
    while (i < quantidade) {
        div.appendChild(createCard(conteudo[i]));
        i++;
    }
    const html = div.outerHTML;
    editor.insertContent(html + "<br/>");
}