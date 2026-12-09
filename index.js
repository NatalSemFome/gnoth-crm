// Scripts da página institucional (index.html)
window.addEventListener('DOMContentLoaded', () => {
    // Menu Mobile da Landing Page Institucional
    const btnMenu = document.getElementById('btnMenuMobileIndex');
    const menuMobile = document.getElementById('menuMobileIndex');

    if (btnMenu && menuMobile) {
        btnMenu.addEventListener('click', () => {
            menuMobile.classList.toggle('hidden');
        });

        menuMobile.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuMobile.classList.add('hidden');
            });
        });
    }

    // Acordeão de Perguntas Frequentes (FAQ)
    document.querySelectorAll('.faq-item').forEach(item => {
        item.addEventListener('click', () => {
            const answer = item.querySelector('.faq-answer');
            const icon = item.querySelector('.faq-icon');
            if (!answer) return;

            const isHidden = answer.classList.contains('hidden');
            answer.classList.toggle('hidden', !isHidden);
            if (icon) {
                icon.textContent = isHidden ? '−' : '+';
            }
        });
    });
    // Depoimentos: arrastar com o mouse para ver os próximos
    const depoimentosTrack = document.getElementById('depoimentosTrack');
    if (depoimentosTrack) {
        let arrastando = false;
        let inicioX = 0;
        let inicioScroll = 0;

        depoimentosTrack.addEventListener('pointerdown', (event) => {
            if (event.pointerType !== 'mouse') return;
            arrastando = true;
            inicioX = event.clientX;
            inicioScroll = depoimentosTrack.scrollLeft;
            depoimentosTrack.classList.add('is-dragging');
            depoimentosTrack.setPointerCapture(event.pointerId);
        });

        depoimentosTrack.addEventListener('pointermove', (event) => {
            if (!arrastando) return;
            depoimentosTrack.scrollLeft = inicioScroll - (event.clientX - inicioX);
        });

        const pararArrasto = () => {
            arrastando = false;
            depoimentosTrack.classList.remove('is-dragging');
        };
        depoimentosTrack.addEventListener('pointerup', pararArrasto);
        depoimentosTrack.addEventListener('pointercancel', pararArrasto);
    }
});
