/**
 * Módulo de carousel CSS puro com input[type=radio].
 * Não injeta nenhum <script> no conteúdo, evitando que o Moodle quebre a navegação ao salvar.
 *
 * @module tiny_componentes/slide
 */

import {get_strings as getStrings} from 'core/str';

/**
 * Abre o diálogo TinyMCE para configurar e inserir um carousel de slides.
 *
 * @param {object} editor   - Instância do editor TinyMCE.
 * @param {boolean} edicao  - Indica se é edição de um carousel existente.
 * @param {Element} elemento - Elemento DOM do carousel existente (usado apenas quando edicao=true).
 */
export async function abrirDialogSlide(editor, edicao, elemento) {
    const strings = await getStrings([
        {key: 'dialog_slide',        component: 'tiny_componentes'},
        {key: 'label_numberslides',  component: 'tiny_componentes'},
        {key: 'button_cancel',       component: 'tiny_componentes'},
        {key: 'button_insert',       component: 'tiny_componentes'},
        {key: 'error_invalidnumber', component: 'tiny_componentes'},
        {key: 'aria_previousslide',  component: 'tiny_componentes'},
        {key: 'aria_nextslide',      component: 'tiny_componentes'},
        {key: 'aria_slidecarousel',  component: 'tiny_componentes'},
        {key: 'aria_slidecontent',   component: 'tiny_componentes'},
    ]);

    const [
        strDialogSlide,
        strLabelNumberSlides,
        strButtonCancel,
        strButtonInsert,
        strErrorInvalidNumber,
        strAriaPreviousSlide,
        strAriaNextSlide,
        strAriaSlideCarousel,
        strAriaSlideContent,
    ] = strings;

    let quantidade;
    if (edicao) {
        quantidade = elemento.dataset.quantidade;
    } else {
        quantidade = "1";
    }

    editor.windowManager.open({
        title: strDialogSlide,
        body: {
            type: "panel",
            items: [
                {
                    type: "selectbox",
                    name: "numero",
                    label: strLabelNumberSlides,
                    enabled: true,
                    items: [
                        {value: "1", text: "1"},
                        {value: "2", text: "2"},
                        {value: "3", text: "3"},
                        {value: "4", text: "4"},
                        {value: "5", text: "5"},
                    ],
                },
            ],
        },
        initialData: {
            numero: quantidade,
        },
        buttons: [
            {
                type: "cancel",
                text: strButtonCancel,
            },
            {
                type: "submit",
                text: strButtonInsert,
                primary: true,
            },
        ],
        onSubmit: (api) => {
            const data = api.getData();
            const numero = parseInt(data.numero, 10);
            if (!isNaN(numero)) {
                if (edicao) {
                    elemento.remove();
                }
                criaSlide(editor, numero, {
                    ariaPreviousSlide: strAriaPreviousSlide,
                    ariaNextSlide: strAriaNextSlide,
                    ariaSlideCarousel: strAriaSlideCarousel,
                    ariaSlideContent: strAriaSlideContent,
                });
            } else {
                editor.windowManager.alert(strErrorInvalidNumber);
            }
            api.close();
        },
    });
}

/**
 * Gera um ID único para o carousel, evitando colisões quando há múltiplos slides na página.
 *
 * @returns {string} ID único baseado em Date.now().
 */
function gerarUid() {
    return String(Date.now());
}

/**
 * Gera o bloco de CSS do carousel para um UID e quantidade de slides específicos.
 *
 * @param {string} uid        - Identificador único do carousel.
 * @param {number} quantidade - Número de slides.
 * @returns {string} CSS completo como string.
 */
function gerarCss(uid, quantidade) {
    const linhas = [
        `.slides-track {`,
        `    display: flex;`,
        `    overflow: hidden;`,
        `    position: relative;`,
        `    width: 100%;`,
        `    transition: transform 0.4s ease;`,
        `}`,
        `.slide {`,
        `    min-width: 100%;`,
        `    flex-shrink: 0;`,
        `}`,
        `.slides-nav {`,
        `    display: flex;`,
        `    justify-content: space-between;`,
        `    position: absolute;`,
        `    top: 40%;`,
        `    width: 100%;`,
        `    pointer-events: none;`,
        `}`,
        `.slides-prev, .slides-next {`,
        `    background: rgba(0,0,0,0.5);`,
        `    color: #fff;`,
        `    padding: 12px 16px;`,
        `    cursor: pointer;`,
        `    pointer-events: all;`,
        `    font-size: 18px;`,
        `    user-select: none;`,
        `    display: none;`,
        `}`,
        `.slides-dots {`,
        `    display: flex;`,
        `    justify-content: center;`,
        `    gap: 8px;`,
        `    padding: 8px 0;`,
        `}`,
        `.slides-dot {`,
        `    width: 10px;`,
        `    height: 10px;`,
        `    border-radius: 50%;`,
        `    background: #ccc;`,
        `    cursor: pointer;`,
        `    display: inline-block;`,
        `}`,
    ];

    for (let i = 1; i <= quantidade; i++) {
        linhas.push(
            `#slide-${uid}-${i}:checked ~ .slides-track {`,
            `    transform: translateX(-${(i - 1) * 100}%);`,
            `}`,
        );

        // Destaca o dot ativo
        linhas.push(
            `#slide-${uid}-${i}:checked ~ .slides-dots label:nth-child(${i}) {`,
            `    background: #666;`,
            `}`,
        );

        // Exibe o par de setas correto para o slide ativo
        linhas.push(
            `#slide-${uid}-${i}:checked ~ .slides-nav .slides-prev-${i},`,
            `#slide-${uid}-${i}:checked ~ .slides-nav .slides-next-${i} {`,
            `    display: block;`,
            `}`,
        );

        // Suprime setas dos outros slides
        for (let j = 1; j <= quantidade; j++) {
            if (j !== i) {
                linhas.push(
                    `#slide-${uid}-${i}:checked ~ .slides-nav .slides-prev-${j},`,
                    `#slide-${uid}-${i}:checked ~ .slides-nav .slides-next-${j} {`,
                    `    display: none;`,
                    `}`,
                );
            }
        }

    }

    return linhas.join('\n');
}

/**
 * Cria o HTML do carousel CSS puro e o insere no editor.
 *
 * @param {object} editor     - Instância do editor TinyMCE.
 * @param {number} quantidade - Número de slides.
 * @param {object} aria       - Strings de acessibilidade.
 * @param {string} aria.ariaPreviousSlide  - Label ARIA para seta anterior.
 * @param {string} aria.ariaNextSlide      - Label ARIA para seta próxima.
 * @param {string} aria.ariaSlideCarousel  - Label ARIA para a região do carousel.
 * @param {string} aria.ariaSlideContent   - Label ARIA para cada slide.
 */
function criaSlide(editor, quantidade, aria) {
    const uid = gerarUid();
    const placeholderSrc =
        M.cfg.wwwroot + '/lib/editor/tiny/plugins/componentes/pix/slides-placeholder.jpg';

    const css = gerarCss(uid, quantidade);

    // Monta as partes do HTML como array de strings para evitar innerHTML com dados do usuário
    const partes = [];

    partes.push(
        `<div class="componentes"`,
        ` data-type="slide"`,
        ` data-quantidade="${quantidade}"`,
        ` role="region"`,
        ` aria-label="${aria.ariaSlideCarousel}"`,
        ` style="position:relative;width:100%;height:auto;">`,
    );

    // Bloco de estilo
    partes.push(`<style data-type="style-slides">${css}</style>`);

    // Inputs de controle (radio)
    for (let i = 1; i <= quantidade; i++) {
        const checked = i === 1 ? ' checked' : '';
        partes.push(
            `<input type="radio"`,
            ` name="carousel-${uid}"`,
            ` id="slide-${uid}-${i}"`,
            ` class="slide-radio"`,
            `${checked}`,
            ` hidden>`,
        );
    }

    // Trilha de slides
    partes.push(`<div class="slides-track">`);
    for (let i = 1; i <= quantidade; i++) {
        partes.push(
            `<div class="slide" role="group" aria-label="${aria.ariaSlideContent} ${i}">`,
            `<img src="${placeholderSrc}"`,
            ` alt="${aria.ariaSlideContent} ${i}"`,
            ` style="width:100%;max-height:400px;object-fit:cover;">`,
            `</div>`,
        );
    }
    partes.push(`</div>`); // .slides-track

    // Navegação (setas) — um par prev/next por slide, exibido via CSS
    partes.push(`<div class="slides-nav">`);
    for (let i = 1; i <= quantidade; i++) {
        const prev = i === 1 ? quantidade : i - 1;
        const next = i === quantidade ? 1 : i + 1;
        partes.push(
            `<label for="slide-${uid}-${prev}"`,
            ` class="slides-prev slides-prev-${i}"`,
            ` aria-label="${aria.ariaPreviousSlide}">&#10094;</label>`,
            `<label for="slide-${uid}-${next}"`,
            ` class="slides-next slides-next-${i}"`,
            ` aria-label="${aria.ariaNextSlide}">&#10095;</label>`,
        );
    }
    partes.push(`</div>`); // .slides-nav

    // Indicadores (dots)
    partes.push(`<div class="slides-dots">`);
    for (let i = 1; i <= quantidade; i++) {
        partes.push(`<label for="slide-${uid}-${i}" class="slides-dot"></label>`);
    }
    partes.push(`</div>`); // .slides-dots

    partes.push(`</div>`); // .componentes

    const html = partes.join('');
    editor.insertContent(html + '<br/>');
}
