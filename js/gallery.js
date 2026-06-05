/* =====================================
   GALERIA MENEGUETI CLUB
===================================== */

document.addEventListener('DOMContentLoaded', () => {

    const galeria =
        document.querySelector('.galeria-imagens');

    if (!galeria) return;

    /* =====================================
       ELEMENTOS
    ===================================== */

    const originalSlides =
        Array.from(galeria.children);

    const nextButton =
        document.querySelector('.galeria-btn.next');

    const prevButton =
        document.querySelector('.galeria-btn.prev');

    const indicators =
        document.querySelectorAll(
            '.galeria-indicators span'
        );

    /* =====================================
       CONFIGURAÇÕES
    ===================================== */

    let index = originalSlides.length;

    let slideWidth = 0;

    let autoPlay;

    const autoPlayDelay = 3500;

    const totalOriginal =
        originalSlides.length;

    /* =====================================
       CLONES INFINITOS
    ===================================== */

    originalSlides.forEach(slide => {

        const clone = slide.cloneNode(true);

        galeria.appendChild(clone);

    });

    originalSlides
        .slice()
        .reverse()
        .forEach(slide => {

            const clone = slide.cloneNode(true);

            galeria.insertBefore(
                clone,
                galeria.firstChild
            );

        });

    /* =====================================
       LARGURA REAL
    ===================================== */

    function updateSlideWidth() {

        const slide =
            galeria.children[0];

        const style =
            window.getComputedStyle(galeria);

        const gap =
            parseInt(style.gap) || 0;

        slideWidth =
            slide.offsetWidth + gap;
    }

    /* =====================================
       POSIÇÃO INICIAL
    ===================================== */

    function setInitialPosition() {

        updateSlideWidth();

        galeria.style.transition = 'none';

        galeria.style.transform =

            `translateX(-${index * slideWidth}px)`;

        updateIndicators();
    }

    /* =====================================
       MOVIMENTO
    ===================================== */

    function moveGallery() {

        galeria.style.transition =
            'transform 0.6s ease';

        galeria.style.transform =

            `translateX(-${index * slideWidth}px)`;

        updateIndicators();
    }

    /* =====================================
       INDICADORES
    ===================================== */

    function updateIndicators() {

        if (!indicators.length) return;

        let realIndex =
            index % totalOriginal;

        if (realIndex < 0) {

            realIndex += totalOriginal;

        }

        indicators.forEach(dot => {

            dot.classList.remove('active');

        });

        if (indicators[realIndex]) {

            indicators[realIndex]
                .classList.add('active');

        }

    }

    /* =====================================
       AUTO PLAY
    ===================================== */

    function startAutoPlay() {

        stopAutoPlay();

        autoPlay = setInterval(() => {

            index++;

            moveGallery();

        }, autoPlayDelay);

    }

    function stopAutoPlay() {

        clearInterval(autoPlay);

    }

    /* =====================================
       BOTÃO NEXT
    ===================================== */

    if (nextButton) {

        nextButton.addEventListener(

            'click',

            () => {

                index++;

                moveGallery();

            }

        );

    }

    /* =====================================
       BOTÃO PREV
    ===================================== */

    if (prevButton) {

        prevButton.addEventListener(

            'click',

            () => {

                index--;

                moveGallery();

            }

        );

    }

    /* =====================================
       LOOP INFINITO
    ===================================== */

    galeria.addEventListener(

        'transitionend',

        () => {

            galeria.style.transition =
                'none';

            if (
                index >= totalOriginal * 2
            ) {

                index = totalOriginal;

            }

            if (
                index < totalOriginal
            ) {

                index =
                    totalOriginal +
                    (index % totalOriginal);

            }

            galeria.style.transform =

                `translateX(-${index * slideWidth}px)`;

            updateIndicators();

        }

    );

    /* =====================================
       PAUSAR NO HOVER
    ===================================== */

    galeria.addEventListener(

        'mouseenter',

        stopAutoPlay

    );

    galeria.addEventListener(

        'mouseleave',

        startAutoPlay

    );

    /* =====================================
       TOUCH MOBILE
    ===================================== */

    let startX = 0;

    galeria.addEventListener(

        'touchstart',

        e => {

            startX =
                e.touches[0].clientX;

        }

    );

    galeria.addEventListener(

        'touchend',

        e => {

            const endX =
                e.changedTouches[0].clientX;

            const distance =
                startX - endX;

            if (distance > 50) {

                index++;

                moveGallery();

            }

            if (distance < -50) {

                index--;

                moveGallery();

            }

        }

    );

    /* =====================================
       INDICADORES CLICÁVEIS
    ===================================== */

    indicators.forEach(

        (indicator, position) => {

            indicator.addEventListener(

                'click',

                () => {

                    index =
                        totalOriginal +
                        position;

                    moveGallery();

                }

            );

        }

    );

    /* =====================================
       RESPONSIVO
    ===================================== */

    window.addEventListener(

        'resize',

        () => {

            setInitialPosition();

        }

    );

    /* =====================================
       PREPARAÇÃO LIGHTBOX
    ===================================== */

    galeria.querySelectorAll('img')
        .forEach(image => {

            image.addEventListener(

                'click',

                () => {}

            );

        });

    /* =====================================
       INICIAR
    ===================================== */

    window.addEventListener(

        'load',

        () => {

            setInitialPosition();

            startAutoPlay();

        }

    );

});
