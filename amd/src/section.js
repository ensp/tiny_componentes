/**
 *
 * @param {*} editor
 * @param {*} edicao
 * @param {*} elemento
 * @param {*} posicaoDefault - posição padrão para uma nova seção ('acima', 'abaixo', ou 'mesmo')
 */
export function abrirDialogSection(
    editor,
    edicao,
    elemento,
    posicaoDefault = "abaixo",
) {
    let inicial = false;
    let color;
    let fontColor;
    let titleColor;
    let onda;
    let bgImage;
    let conteudoHeader;
    let conteudo = [];
    let elementoAnterior = null; // Store the previous element for positioning

    if (edicao) {
        inicial = elemento.dataset.inicial === "true";
        color = elemento.dataset.color;
        fontColor = elemento.dataset.fontColor;
        titleColor = elemento.dataset.titlecolorinput;
        onda = elemento.dataset.onda === "true";
        bgImage = elemento.dataset.bgImage || "";
        conteudoHeader =
            elemento.querySelector(".section-header")?.innerHTML ||
            "Titulo da Seção";
        let allElements = elemento.querySelectorAll(".section-content-html");
        if (allElements.length > 0) {
            allElements.forEach((element) => {
                conteudo.push(element.innerHTML);
            });
        } else {
            conteudo = [
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. " +
                    "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
            ];
        }
        // Store the previous sibling for reference when re-inserting
        elementoAnterior = elemento.previousElementSibling;
    } else {
        color = "";
        fontColor = "";
        titleColor = "";
        bgImage = "";
        onda = false;
        conteudoHeader = "Lorem Ipsum";
        conteudo = [
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. " +
                "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        ];
    }

    // For editing, we don't need to consider the posicaoDefault parameter
    // since we always want to keep the section in the same position
    const initialPosicao = edicao ? "mesmo" : posicaoDefault;

    // Create initial data object first - ensure all values exist with proper defaults
    const initialData = {
        colorinput: color || "",
        fontcolorinput: fontColor || "",
        titlecolorinput: titleColor || "",
        onda: onda || false,
        inicial: inicial || false,
        posicao: initialPosicao, // Default position value
    };
    // Only set src if it's not empty to avoid the "Value.set was undefined" error
    if (bgImage && bgImage.trim() !== "") {
        initialData.src = { value: bgImage };
    }

    let dialogItems = [
        {
            type: "checkbox",
            name: "inicial",
            label: "É tela inicial",
            enabled: true,
        },
        {
            type: "colorinput",
            name: "colorinput",
            label: "Cor de fundo:",
            enabled: true,
        },
        {
            type: "colorinput",
            name: "fontcolorinput",
            label: "Cor da fonte:",
            enabled: true,
        },
        {
            type: "colorinput",
            name: "titlecolorinput",
            label: "Cor da titulo:",
            enabled: true,
        },
        {
            type: "checkbox",
            name: "onda",
            label: "Onda na divisão",
            enabled: true,
        },
        {
            type: "urlinput",
            name: "src",
            filetype: "image",
            label: "Imagem de fundo",
            enabled: true,
        },
    ];

    // Only show position option when creating a new section (not editing)
    // and only if the position was not explicitly set (allows for buttons to force a position)
    if (!edicao && posicaoDefault === "abaixo") {
        dialogItems.push({
            type: "selectbox", // Using selectbox instead of radio
            name: "posicao",
            label: "Posição da seção",
            items: [
                { text: "Abaixo do conteúdo atual", value: "abaixo" },
                { text: "Acima do conteúdo atual", value: "acima" },
            ],
        });
    }

    editor.windowManager.open({
        title: "Seções",
        body: {
            type: "panel",
            items: dialogItems,
        },
        initialData: initialData,
        buttons: [
            {
                type: "cancel",
                text: "Cancelar",
            },
            {
                type: "submit",
                text: "Inserir",
                primary: true,
            },
        ],
        onSubmit: (api) => {
            const data = api.getData();
            const inicial = data.inicial; // Get whether it's initial screen
            const color = data.colorinput; // Obter a cor selecionada
            const fontColor = data.fontcolorinput; // Obter a cor selecionada
            const titleColor = data.titlecolorinput; // Obter a cor selecionada
            const onda = data.onda; // Obter a cor selecionada

            // Handle the URL input format which might be an object with value property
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

            // If editing, always use 'mesmo' position
            // Otherwise use the selected position or the default forced position
            let posicao = edicao ? "mesmo" : data.posicao || posicaoDefault;

            if (edicao) {
                elemento.remove();
            }

            criaSection(
                editor,
                color,
                fontColor,
                titleColor,
                onda,
                conteudoHeader,
                conteudo,
                bgImage,
                posicao,
                elementoAnterior,
                inicial,
            );
            api.close();
        },
    });
}

/**
 *
 * @param {*} editor
 * @param {*} color
 * @param {*} fontColor
 * @param {*} titlecolorinput
 * @param {*} onda
 * @param {*} conteudoHeader
 * @param {*} conteudo
 * @param {*} bgImage
 * @param {*} posicao - 'acima', 'abaixo', ou 'mesmo' para posicionamento
 * @param {*} elementoAnterior - elemento de referência para posicionamento
 * @param {*} inicial - se é tela inicial
 *
 */
function criaSection(
    editor,
    color,
    fontColor,
    titlecolorinput,
    onda,
    conteudoHeader,
    conteudo,
    bgImage,
    posicao = "abaixo",
    elementoAnterior = null,
    inicial = false,
) {
    const div = document.createElement("div");
    div.classList.add("componentes");
    div.dataset.type = "section";
    div.dataset.color = color;
    div.dataset.fontColor = fontColor;
    div.dataset.titlecolorinput = titlecolorinput;
    div.dataset.onda = onda;
    div.dataset.bgImage = bgImage || "";
    div.dataset.inicial = inicial;
    let css = `
        width: 100%;
        padding-top: 20px;
        padding-bottom: 0px;
        position: relative;
        background-color: ${color};
        color: ${fontColor};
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

    const sectionContent = document.createElement("div");
    let sectionContentCss = inicial
        ? `
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            align-items: center;
            width: 100%;
            height: 100vh;
        `
        : `
            margin: 0 auto;
            max-width: 900px;
        `;
    sectionContent.style.cssText = sectionContentCss;

    let sectionHeader = document.createElement("div");
    sectionHeader.classList.add("section-header");
    let sectionHeaderCss = inicial
        ? `
            flex: 1 1 50%;
            text-shadow: 0 1px #0003;
            margin: 0;
            font-size: 2.5rem;
            font-family: "Open Sans", sans-serif;
            font-weight: 700;
            line-height: 1.5;
            color: ${titlecolorinput};
            padding: 20px;
            box-sizing: border-box;
            margin-top: 40px;
        `
        : `
            text-shadow: 0 1px #0003;
            margin-top: 40px;
            margin-bottom: 1.25rem;
            font-size: 1.9rem;
            font-family: "Open Sans", sans-serif;
            font-weight: 700;
            line-height: 30px;
            margin-left: 20px;
            color: ${titlecolorinput};
        `;
    sectionHeader.style.cssText = sectionHeaderCss;
    sectionHeader.innerHTML = conteudoHeader;

    let sectionContentHtml = document.createElement("div");
    sectionContentHtml.classList.add("section-content-html");
    let sectionContentHtmlCss = inicial
        ? `
            flex: 1 1 50%;
            padding: 20px;
            font-size: 2.5rem;
            font-family: "Open Sans", sans-serif;
            font-weight: 700;
            line-height: 1.5;
            color: ${fontColor};
            box-sizing: border-box;
        `
        : `
            font-family: "Open Sans", sans-serif;
            padding: 20px;
            font-size: 1.25rem;
            line-height: 1.625em;
        `;
    sectionContentHtml.style.cssText = sectionContentHtmlCss;

    conteudo.forEach((element) => {
        let p = document.createElement("p");
        p.innerHTML = element;
        sectionContentHtml.appendChild(p);
    });

    sectionContent.appendChild(sectionHeader);
    sectionContent.appendChild(sectionContentHtml);
    div.appendChild(sectionContent);
    const wave = document.createElement("div");
    wave.dataset.type = "section-diviser";
    let waveCss = `
        width: 100%;
        position: absolute;
        overflow: hidden;
        z-index: 99;
    `;
    wave.style.cssText = waveCss;
    const pathData =
        "M0,0V22c47.79,11.1,103.59,16.08,158,14,70.36-2.68,136.33-16.65,206.8-18.75" +
        "C438.64,16.21,512.34,26.83,583,36.02c69.27,9,138.3,12.44,209.4,6.54,36.15-3," +
        "69.85-8.92,104.45-14.67C989.49,12.5,1113,-7.14,1200,26.23V0Z";
    wave.innerHTML = `<svg class="wave" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 60" preserveAspectRatio="none">
            <path d="${pathData}" fill="${color}"></path>
        </svg>`;
    if (onda) {
        div.appendChild(wave);
    }
    const html = div.outerHTML;
    const body = editor.getBody();
    const fragment = editor.dom.createFragment(html);

    // Determine where to insert the section based on the position parameter
    if (posicao === "acima") {
        // Look for the current section component
        const currentSection = editor.selection
            .getNode()
            .closest('[data-type="section"]');

        if (currentSection) {
            // Insert before the current section
            body.insertBefore(fragment, currentSection);
        } else if (body.firstChild) {
            // If no section is selected, insert at the beginning of the editor content
            body.insertBefore(fragment, body.firstChild);
        } else {
            body.appendChild(fragment);
        }
    } else if (posicao === "mesmo" && elementoAnterior) {
        // Insert after the stored reference element
        if (elementoAnterior.nextSibling) {
            body.insertBefore(fragment, elementoAnterior.nextSibling);
        } else {
            body.appendChild(fragment);
        }
    } else if (posicao === "abaixo") {
        // Look for the current section component
        const currentSection = editor.selection
            .getNode()
            .closest('[data-type="section"]');

        if (currentSection) {
            // Insert after the current section
            if (currentSection.nextSibling) {
                body.insertBefore(fragment, currentSection.nextSibling);
            } else {
                body.appendChild(fragment);
            }
        } else {
            // If no section is selected, insert at the end of the editor content
            body.appendChild(fragment);
        }
    } else {
        // Default: insert at the end of the editor content
        body.appendChild(fragment);
    }

    // Move cursor to the end of the inserted section
    editor.selection.select(body, true);
    editor.selection.collapse(false);
}
