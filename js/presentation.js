(function () {
    'use strict';

    var slides = Array.prototype.slice.call(document.querySelectorAll('.slide'));
    var current = 0;
    var total = slides.length;

    var prevBtn = document.querySelector('.nav__btn--prev');
    var nextBtn = document.querySelector('.nav__btn--next');
    var currentEl = document.querySelector('.nav__current');
    var totalEl = document.querySelector('.nav__total');
    var progressBar = document.querySelector('.progress__bar');

    var touchStartX = 0;
    var touchStartY = 0;

    totalEl.textContent = total;

    function goTo(index) {
        if (index < 0 || index >= total || index === current) return;

        slides[current].classList.remove('active');
        slides[current].classList.add(index > current ? 'prev' : '');

        current = index;

        slides[current].classList.remove('prev');
        slides[current].classList.add('active');

        updateUI();
    }

    function next() {
        goTo(current + 1);
    }

    function prev() {
        goTo(current - 1);
    }

    function updateUI() {
        currentEl.textContent = current + 1;
        prevBtn.disabled = current === 0;
        nextBtn.disabled = current === total - 1;
        progressBar.style.width = ((current + 1) / total * 100) + '%';
    }

    document.addEventListener('keydown', function (e) {
        switch (e.key) {
            case 'ArrowRight':
            case 'ArrowDown':
            case ' ':
            case 'PageDown':
                e.preventDefault();
                next();
                break;
            case 'ArrowLeft':
            case 'ArrowUp':
            case 'PageUp':
                e.preventDefault();
                prev();
                break;
            case 'Home':
                e.preventDefault();
                goTo(0);
                break;
            case 'End':
                e.preventDefault();
                goTo(total - 1);
                break;
        }
    });

    prevBtn.addEventListener('click', prev);
    nextBtn.addEventListener('click', next);

    document.addEventListener('touchstart', function (e) {
        touchStartX = e.changedTouches[0].screenX;
        touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });

    document.addEventListener('touchend', function (e) {
        var dx = e.changedTouches[0].screenX - touchStartX;
        var dy = e.changedTouches[0].screenY - touchStartY;

        if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
            if (dx < 0) next();
            else prev();
        }
    }, { passive: true });

    document.addEventListener('click', function (e) {
        if (e.target.closest('.nav')) return;
        var x = e.clientX / window.innerWidth;
        if (x > 0.7) next();
        else if (x < 0.3) prev();
    });

    updateUI();
})();
