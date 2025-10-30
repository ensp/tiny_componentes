/**
 *
 * @param {*} editor
 * @param {*} edicao
 * @param {*} elemento
 */
export function abrirDialogSlide(editor, edicao, elemento) {
    let quantidade;
    if (edicao) {
        quantidade = elemento.dataset.quantidade;
    } else {
        quantidade = "1";
    }
    editor.windowManager.open({
        title: "Slides",
        body: {
            type: "panel",
            items: [
                {
                    type: "selectbox",
                    name: "numero",
                    label: "Número de Slides:",
                    enabled: true,
                    items: [
                        { value: "1", text: "1" },
                        { value: "2", text: "2" },
                        { value: "3", text: "3" },
                        { value: "4", text: "4" },
                        { value: "5", text: "5" },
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
            const numero = parseInt(data.numero, 10);
            if (!isNaN(numero)) {
                if (edicao) {
                    elemento.remove();
                }
                criaSlide(editor, numero);
            } else {
                editor.windowManager.alert(
                    "Por favor, insira um número válido.",
                );
            }
            api.close();
        },
    });
}

/**
 *
 * @param {*} editor
 * @param {*} quantidade
 */
function criaSlide(editor, quantidade) {
    const div = document.createElement("div");
    div.classList.add("componentes");
    div.dataset.type = "slides";
    div.dataset.quantidade = quantidade;
    div.setAttribute("role", "region");
    div.setAttribute("aria-roledescription", "carrossel");
    div.setAttribute("aria-label", "Apresentação de slides");
    let css = `position: relative; width: 100%; height: auto; overflow: hidden;`;
    div.style.cssText = css;

    const slideshowContainer = document.createElement("div");
    slideshowContainer.classList.add("slides");
    let cssSlideShowContainer = ``;
    slideshowContainer.style.cssText = cssSlideShowContainer;

    const createSlide = (index) => {
        const slide = document.createElement("div");
        slide.classList.add("slide");
        slide.setAttribute("role", "group");
        slide.setAttribute("aria-roledescription", "slide");
        slide.setAttribute("aria-label", `Slide ${index + 1} de ${quantidade}`);
        slide.style.cssText = "min-width: 100%; flex: 0 0 100%;";

        const img = document.createElement("img");
        img.classList.add("slide-img");
        img.style.cssText = `min-width: 100%; max-height: 100%; object-fit: cover;`;
        img.setAttribute("alt", `Conteúdo do slide ${index + 1}`);
        img.src = "https://moodle.org/theme/moodleorg/pix/academy.jpg";
        slide.appendChild(img);
        return slide;
    };

    const createPrevAndNext = () => {
        const prev = document.createElement("button");
        prev.classList.add("prev");
        prev.textContent = "❮";
        prev.setAttribute("type", "button");
        prev.setAttribute("aria-label", "Slide anterior");
        prev.style.cssText = `
            cursor: pointer;
            position: absolute;
            top: 40%;
            left: 0;
            z-index: 100;
            color: #FFF;
            padding: 16px;
            font-weight: bold;
            font-size: 20px;
            background: rgba(0,0,0,0.5);
            border: none;
        `;

        const next = document.createElement("button");
        next.classList.add("next");
        next.textContent = "❯";
        next.setAttribute("type", "button");
        next.setAttribute("aria-label", "Próximo slide");
        next.style.cssText = `
            cursor: pointer;
            position: absolute;
            top: 40%;
            right: 0;
            z-index: 100;
            color: #FFF;
            padding: 16px;
            font-weight: bold;
            font-size: 20px;
            background: rgba(0,0,0,0.5);
            border: none;
        `;

        return [prev, next];
    };

    const controls = createPrevAndNext();
    div.appendChild(controls[0]);
    div.appendChild(controls[1]);

    let i = 0;
    while (i < quantidade) {
        slideshowContainer.appendChild(createSlide(i));
        i++;
    }

    div.appendChild(slideshowContainer);

    // Create live region for announcements
    const liveRegion = document.createElement("div");
    liveRegion.classList.add("slide-live-region");
    liveRegion.setAttribute("aria-live", "polite");
    liveRegion.setAttribute("aria-atomic", "true");
    liveRegion.style.cssText =
        "position: absolute; width: 1px; height: 1px; margin: -1px; " +
        "padding: 0; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;";
    div.appendChild(liveRegion);

    const createScript = () => {
        const script = document.createElement("script");
        script.textContent = `
            let slideIndex = 1;
            let timeout;
            let isPaused = false;

            document.addEventListener('DOMContentLoaded', () => {
                const slidesContainer = document.querySelector('.slides');
                const prevButton = document.querySelector('.prev');
                const nextButton = document.querySelector('.next');
                const slidesComponent = document.querySelector('[data-type="slides"]');
                const liveRegion = document.querySelector('.slide-live-region');

                slidesContainer.style = 'display: flex; transition: transform 0.5s ease;';

                // Initialize slides
                showSlides(slideIndex);

                // Set up event listeners
                prevButton.addEventListener('click', () => plusSlides(-1));
                nextButton.addEventListener('click', () => plusSlides(1));

                // Pause on hover or focus within component
                slidesComponent.addEventListener('mouseenter', pauseSlideshow);
                slidesComponent.addEventListener('mouseleave', resumeSlideshow);
                slidesComponent.addEventListener('focusin', pauseSlideshow);
                slidesComponent.addEventListener('focusout', resumeSlideshow);

                // Global keyboard navigation when component has focus
                slidesComponent.addEventListener('keydown', (e) => {
                    switch (e.key) {
                        case 'ArrowLeft':
                            e.preventDefault();
                            plusSlides(-1);
                            break;
                        case 'ArrowRight':
                            e.preventDefault();
                            plusSlides(1);
                            break;
                        case 'Home':
                            e.preventDefault();
                            goToSlide(1);
                            break;
                        case 'End':
                            e.preventDefault();
                            goToSlide(${quantidade});
                            break;
                        case ' ':
                        case 'Enter':
                            if (e.target === prevButton) {
                                e.preventDefault();
                                plusSlides(-1);
                            } else if (e.target === nextButton) {
                                e.preventDefault();
                                plusSlides(1);
                            }
                            break;
                    }
                });

                // Start the slideshow
                timeout = setTimeout(() => {
                    if (!isPaused) plusSlides(1);
                }, 5000);

                function pauseSlideshow() {
                    isPaused = true;
                    clearTimeout(timeout);
                }

                function resumeSlideshow() {
                    if (!slidesComponent.contains(document.activeElement)) {
                        isPaused = false;
                        timeout = setTimeout(() => {
                            if (!isPaused) plusSlides(1);
                        }, 5000);
                    }
                }

                function announceSlide() {
                    liveRegion.textContent = \`Slide \${slideIndex} de ${quantidade}\`;
                }
            });

            function goToSlide(n) {
                clearTimeout(timeout);
                showSlides(slideIndex = n);
            }

            function plusSlides(n) {
                clearTimeout(timeout);
                showSlides(slideIndex += n);
            }

            function showSlides(n) {
                if (n > ${quantidade}) {slideIndex = 1}
                if (n < 1) {slideIndex = ${quantidade}}

                const slides = document.querySelector('.slides');
                const allSlides = document.querySelectorAll('.slide');

                // Set aria-current only on the active slide
                allSlides.forEach((slide, index) => {
                    if (index === slideIndex - 1) {
                        slide.setAttribute('aria-current', 'true');
                    } else {
                        slide.removeAttribute('aria-current');
                    }
                });

                slides.style.transform = 'translateX(' + (-(slideIndex - 1) * 100) + '%)';

                // Update live region to announce current slide
                const liveRegion = document.querySelector('.slide-live-region');
                if (liveRegion) {
                    liveRegion.textContent = \`Slide \${slideIndex} de ${quantidade}\`;
                }

                // Restart timeout if not paused
                if (!isPaused) {
                    timeout = setTimeout(() => plusSlides(1), 5000);
                }
            }
        `;
        return script;
    };

    div.appendChild(createScript());
    const html = div.outerHTML;
    editor.insertContent(html + "<br/>");
}
