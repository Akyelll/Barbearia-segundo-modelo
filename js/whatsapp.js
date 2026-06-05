// ==========================
// WHATSAPP
// ==========================

const whatsappButton =
    document.querySelector('.whatsapp-button');

window.addEventListener('scroll', () => {

    if (window.scrollY > 300) {

        whatsappButton.style.opacity = '1';

    } else {

        whatsappButton.style.opacity = '.85';

    }

});