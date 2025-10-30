/**
 *
 * @param {*} editor
 * @param {*} edicao
 * @param {*} elemento
 * @param {*} posicaoDefault - posição padrão para uma nova seção ('acima', 'abaixo', ou 'mesmo')
 */
export function abrirDialogHero(
    editor,
    edicao,
    elemento,
    posicaoDefault = "abaixo",
) {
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
            label: "Cor de fundo:",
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

    if (!edicao && posicaoDefault === "abaixo") {
        dialogItems.push({
            type: "selectbox", // Using selectbox instead of radio
            name: "posicao",
            label: "Posição da seção",
            items: [
                {text: "Abaixo do conteúdo atual", value: "abaixo"},
                {text: "Acima do conteúdo atual", value: "acima"},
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
    div.dataset.type = "section";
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
