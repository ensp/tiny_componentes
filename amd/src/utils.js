/**
 *
 * Função que insere ou altera o estilo de uma tag style no conteúdo do editor
 * @param {*} editor
 * @param {string} borderRadius - The border radius value
 * @param {boolean} dropShadow - Whether to add drop shadow
 * @param {string} imgMargin - The image margin value
 */
export function insereOuAlteraEstilo(
    editor,
    borderRadius = "0px",
    dropShadow = false,
    imgMargin = "1.25rem",
) {
    if (editor.getContent().includes('data-type="style-componentes"')) {
        const styleElement = editor
            .getBody()
            .querySelector('[data-type="style-componentes"]');
        styleElement.dataset.borderRadius = borderRadius;
        styleElement.dataset.dropShadow = dropShadow;
        styleElement.dataset.imgMargin = imgMargin;
        styleElement.textContent = gerarConteudoEstilo(
            borderRadius,
            dropShadow,
            imgMargin,
        );
    } else {
        insereEstilo(editor, borderRadius, dropShadow, imgMargin);
    }
}

/**
 * Função que insere uma tag style no conteúdo do editor
 * @param {*} editor
 * @param {string} borderRadius - The border radius value
 * @param {boolean} dropShadow - Whether to add drop shadow
 * @param {string} imgMargin - The image margin value
 */
function insereEstilo(
    editor,
    borderRadius = "0px",
    dropShadow = false,
    imgMargin = "1.25rem",
) {
    const div = document.createElement("div");
    const styleElement = document.createElement("style");
    styleElement.dataset.type = "style-componentes";
    styleElement.dataset.borderRadius = borderRadius;
    styleElement.dataset.dropShadow = dropShadow;
    styleElement.dataset.imgMargin = imgMargin;
    styleElement.textContent = gerarConteudoEstilo(
        borderRadius,
        dropShadow,
        imgMargin,
    );
    div.appendChild(styleElement);
    editor.setContent(editor.getContent() + div.innerHTML);
}

/**
 * Gera o conteúdo CSS para o estilo
 * @param {string} borderRadius - The border radius value
 * @param {boolean} dropShadow - Whether to add drop shadow
 * @param {string} imgMargin - The image margin value
 * @returns {string} - The CSS content
 */
function gerarConteudoEstilo(borderRadius, dropShadow, imgMargin = "1.25rem") {
    const shadowValue = dropShadow
        ? "box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);"
        : "";

    return `
        .section-content-html img:not(.slides img) {
            margin-left: ${imgMargin};
            margin-right: ${imgMargin};
        }
        .component-card, .component-toggle {
            border-radius: ${borderRadius};
            ${shadowValue}
        }
    `;
}

/**
 * Obtém as configurações de estilo atuais do editor
 * @param {*} editor - TinyMCE editor instance
 * @returns {Object} - Objeto com as configurações de estilo (borderRadius, dropShadow e imgMargin)
 */
export function obterConfiguracaoEstiloAtual(editor) {
    const defaultConfig = {
        borderRadius: "0px",
        dropShadow: false,
        imgMargin: "1.25rem",
    };

    if (!editor.getContent().includes('data-type="style-componentes"')) {
        return defaultConfig;
    }

    const styleElement = editor
        .getBody()
        .querySelector('[data-type="style-componentes"]');
    if (!styleElement) {
        return defaultConfig;
    }

    return {
        borderRadius:
            styleElement.dataset.borderRadius || defaultConfig.borderRadius,
        dropShadow: styleElement.dataset.dropShadow === "true",
        imgMargin: styleElement.dataset.imgMargin || defaultConfig.imgMargin,
    };
}
