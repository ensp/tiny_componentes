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

        const accordionWrappers =
            elemento.querySelectorAll(".accordion-wrapper");
        accordionWrappers.forEach((wrapper) => {
            const titleElement = wrapper.previousElementSibling;
            const contentElement = wrapper.querySelector("div");
            conteudos.push({
                titulo: titleElement
                    ? titleElement.querySelector("div").textContent
                    : defaultTitle,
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
 * Creates an accordion component with the specified parameters
 *
 * @param {Object} editor - TinyMCE editor instance
 * @param {number} quantidade - Number of accordion items to create
 * @param {string} color - Background color for accordion headers
 * @param {string} fontColor - Font color for accordion headers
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

    const css = `
        border: 1px solid #ccc;
        margin: 10px;
        background-color: ${color};
        border-radius: 20px;
        padding: 0px;
    `;
    div.style.cssText = css;

    const createArrow = (fontColor) => {
        const svg = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "svg",
        );
        svg.setAttribute("width", "24");
        svg.setAttribute("height", "24");
        svg.setAttribute("viewBox", "0 0 24 24");
        svg.setAttribute("fill", "none");
        svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");

        const path = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "path",
        );
        path.setAttribute("d", "M7 10l5 5 5-5H7z");
        path.setAttribute("fill", fontColor);
        path.setAttribute("fill-opacity", "0.54");
        path.setAttribute("stroke", fontColor);
        path.setAttribute("stroke-width", "2");
        path.setAttribute("stroke-linecap", "round");
        path.setAttribute("stroke-linejoin", "round");
        svg.appendChild(path);

        const svgWrapper = document.createElement("div");
        svgWrapper.style.cssText = `
            width: 24px;
            height: 24px;
            display: flex;
            justify-content: center;
            align-items: center;
            margin-right: 10px;
            cursor: pointer;
        `;
        svgWrapper.appendChild(svg);
        return svgWrapper;
    };

    const createTitle = (titulo) => {
        const titleDiv = document.createElement("div");
        titleDiv.setAttribute("role", "button");
        titleDiv.setAttribute("tabindex", "0");
        titleDiv.setAttribute("aria-expanded", "false");
        titleDiv.style.cssText = `
            padding: 0px;
            cursor: pointer;
            display: flex;
            justify-content: space-between;
            align-items: center;
            color: ${fontColor};
        `;
        const spanTitulo = document.createElement("div");
        spanTitulo.textContent = titulo;
        spanTitulo.style.cssText = `margin: 20px;`;
        titleDiv.appendChild(spanTitulo);
        titleDiv.appendChild(createArrow(fontColor));
        return titleDiv;
    };

    const createWrapper = (conteudo, last) => {
        const wrapper = document.createElement("div");
        wrapper.classList.add("accordion-wrapper");
        wrapper.style.cssText = `
            height: 0;
            overflow: hidden;
            transition: height 0.3s ease-in-out;
            ${!last ? "border-top: 1px solid #ccc;" : ""}
        `;

        const conteudoDiv = document.createElement("div");
        conteudoDiv.style.cssText = `
            padding: 20px;
            background-color: #ffffff;
            ${last ? "border-bottom-left-radius: 20px; border-bottom-right-radius: 20px;" : ""}
        `;
        conteudoDiv.textContent = conteudo;
        wrapper.appendChild(conteudoDiv);

        if (!document.querySelector("#styleToHaveTheWrapperOpen")) {
            const styleToHaveTheWrapperOpen = document.createElement("style");
            styleToHaveTheWrapperOpen.id = "styleToHaveTheWrapperOpen";
            styleToHaveTheWrapperOpen.textContent = `
                body[id='tinymce'] .accordion-wrapper {
                    height: auto !important;
                    overflow: visible;
                    transition: height 0.3s ease-in-out;
                }
            `;
            wrapper.appendChild(styleToHaveTheWrapperOpen);
        }

        return wrapper;
    };

    const createScript = () => {
        const script = document.createElement("script");
        script.textContent = `
            (function() {
                const accordionTitle = document.currentScript.previousElementSibling.previousElementSibling;

                function toggleAccordion() {
                    const divTeste = accordionTitle.nextElementSibling.children[0];
                    const calculatedHeight = window.getComputedStyle(divTeste).height;

                    if (accordionTitle.nextElementSibling.style.height.trim() == "0px") {
                        accordionTitle.nextElementSibling.style.height = calculatedHeight;
                        accordionTitle.children[1].style.transform = "rotate(180deg)";
                        accordionTitle.children[1].style.transition = "transform 0.3s ease-in-out";
                        accordionTitle.setAttribute("aria-expanded", "true");
                    } else {
                        accordionTitle.nextElementSibling.style.height = "0px";
                        accordionTitle.children[1].style.transform = "rotate(0deg)";
                        accordionTitle.children[1].style.transition = "transform 0.3s ease-in-out";
                        accordionTitle.setAttribute("aria-expanded", "false");
                    }
                }

                accordionTitle.addEventListener("click", toggleAccordion);

                accordionTitle.addEventListener("keydown", function(e) {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        toggleAccordion();
                    }
                });
            })();
        `;
        return script;
    };

    if (conteudos.length > quantidade) {
        conteudos = conteudos.slice(0, quantidade);
    }

    while (conteudos.length < quantidade) {
        conteudos.push({
            titulo: defaultTitle,
            conteudo: defaultLoremText,
        });
    }

    let i = 0;
    while (i < quantidade) {
        let last = false;
        if (i == quantidade - 1) {
            last = true;
        }

        const titulo = conteudos[i].titulo;
        const conteudo = conteudos[i].conteudo;

        div.appendChild(createTitle(titulo));
        div.appendChild(createWrapper(conteudo, last));
        div.appendChild(createScript());
        i++;
    }

    const html = div.outerHTML;
    editor.insertContent(html + "<br/>");
}
