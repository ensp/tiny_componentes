import { get_strings as getStrings } from "core/str";

/**
 * Opens a dialog to create or edit an accordion component
 *
 * @param {Object} editor - TinyMCE editor instance
 * @param {boolean} edicao - Whether this is an edit operation
 * @param {HTMLElement} elemento - The accordion element being edited (if edicao is true)
 * @returns {Promise<void>}
 */
export async function abrirDialogAccordion(editor, edicao, elemento) {
    const strings = await getStrings([
        { key: "dialog_accordion", component: "tiny_componentes" },
        { key: "label_numbercomponents", component: "tiny_componentes" },
        { key: "label_backgroundcolor", component: "tiny_componentes" },
        { key: "label_fontcolor", component: "tiny_componentes" },
        { key: "button_cancel", component: "tiny_componentes" },
        { key: "button_insert", component: "tiny_componentes" },
        { key: "error_invalidnumber", component: "tiny_componentes" },
        { key: "default_title", component: "tiny_componentes" },
        { key: "default_loremtext", component: "tiny_componentes" },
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
        defaultLoremText,
    ] = strings;

    let quantidade;
    let color;
    let fontColor;
    let conteudos = [];

    if (edicao) {
        quantidade = elemento.dataset.quantidade;
        color = elemento.dataset.color;
        fontColor = elemento.dataset.fontColor;

        const accordionItems = elemento.querySelectorAll(".accordion-item");
        accordionItems.forEach((item) => {
            const titleElement = item.querySelector(".accordion-summary");
            const contentElement = item.querySelector(".accordion-content");
            conteudos.push({
                titulo: titleElement ? titleElement.textContent : defaultTitle,
                conteudo: contentElement
                    ? contentElement.textContent
                    : defaultLoremText,
            });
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
                        { value: "1", text: "1" },
                        { value: "2", text: "2" },
                        { value: "3", text: "3" },
                        { value: "4", text: "4" },
                        { value: "5", text: "5" },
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
            const numero = parseInt(data.numero, 10);
            const color = data.colorinput;
            const fontColor = data.fontcolorinput;
            if (!isNaN(numero)) {
                if (edicao) {
                    elemento.remove();
                }
                criaAccordion(
                    editor,
                    numero,
                    color,
                    fontColor,
                    conteudos,
                    defaultTitle,
                    defaultLoremText,
                );
            } else {
                editor.windowManager.alert(errorInvalidNumber);
            }
            api.close();
        },
    });
}

/**
 * Creates an accordion component using native <details>/<summary> HTML elements
 * with CSS animation — no <script> tags injected into the content.
 *
 * @param {Object} editor - TinyMCE editor instance
 * @param {number} quantidade - Number of accordion items to create
 * @param {string} color - Background color for accordion items
 * @param {string} fontColor - Font color for accordion items
 * @param {Array<{titulo: string, conteudo: string}>} conteudos - Array of content for each accordion item
 * @param {string} defaultTitle - Default title text
 * @param {string} defaultLoremText - Default content text
 */
function criaAccordion(
    editor,
    quantidade,
    color,
    fontColor,
    conteudos,
    defaultTitle,
    defaultLoremText,
) {
    const div = document.createElement("div");
    div.classList.add("componentes");
    div.dataset.type = "accordion";
    div.dataset.quantidade = quantidade;
    div.dataset.color = color;
    div.dataset.fontColor = fontColor;

    // Inject animation styles as the first child of the wrapper.
    // Uses data-type="style-accordion" to avoid duplication.
    const style = document.createElement("style");
    style.dataset.type = "style-accordion";
    style.textContent = `
        .accordion-item { border-top: 1px solid #ccc; }
        .accordion-item:first-of-type { border-top: none; }
        .accordion-item > .accordion-content {
            overflow: hidden;
            padding: 0 20px;
            max-height: 0;
            transition: max-height 0.3s ease, padding 0.3s ease;
        }
        .accordion-item[open] > .accordion-content {
            max-height: 9999px;
            padding: 20px;
        }
        .accordion-summary {
            padding: 15px 20px;
            cursor: pointer;
            display: flex;
            justify-content: space-between;
            align-items: center;
            list-style: none;
            user-select: none;
        }
        .accordion-summary::-webkit-details-marker { display: none; }
    `;
    div.appendChild(style);

    if (conteudos.length > quantidade) {
        conteudos = conteudos.slice(0, quantidade);
    }

    while (conteudos.length < quantidade) {
        conteudos.push({
            titulo: defaultTitle,
            conteudo: defaultLoremText,
        });
    }

    for (let i = 0; i < quantidade; i++) {
        const titulo = conteudos[i].titulo;
        const conteudo = conteudos[i].conteudo;

        const details = document.createElement("details");
        details.classList.add("accordion-item");
        details.style.backgroundColor = color || "";
        details.style.color = fontColor || "";

        const summary = document.createElement("summary");
        summary.classList.add("accordion-summary");
        summary.textContent = titulo;

        const contentDiv = document.createElement("div");
        contentDiv.classList.add("accordion-content");
        contentDiv.textContent = conteudo;

        details.appendChild(summary);
        details.appendChild(contentDiv);
        div.appendChild(details);
    }

    const html = div.outerHTML;
    editor.insertContent(html + "<br/>");
}
