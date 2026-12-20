(function () {
    'use strict';

    var slides = Array.prototype.slice.call(document.querySelectorAll('.slide'));
    var current = 0;
    var total = slides.length;

    var prevBtn = document.querySelector('.nav__btn--prev');
    var nextBtn = document.querySelector('.nav__btn--next');
    var fsBtn = document.querySelector('.nav__btn--fullscreen');
    var fsIconExpand = fsBtn ? fsBtn.querySelector('.icon-expand') : null;
    var fsIconCollapse = fsBtn ? fsBtn.querySelector('.icon-collapse') : null;
    var currentEl = document.querySelector('.nav__current');
    var totalEl = document.querySelector('.nav__total');
    var progressBar = document.querySelector('.progress__bar');

    var touchStartX = 0;
    var touchStartY = 0;
    var isSwiping = false;

    var fsSupported = !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
    var isStandalone = window.navigator.standalone === true ||
        (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);

    totalEl.textContent = total;

    function slideId(index) {
        return slides[index].id || 'slide-' + (index + 1);
    }

    function indexFromHash() {
        var hash = window.location.hash.slice(1);
        if (!hash) return 0;
        for (var i = 0; i < total; i++) {
            if (slideId(i) === hash) return i;
        }
        var num = parseInt(hash, 10);
        if (!isNaN(num) && num >= 1 && num <= total) return num - 1;
        return 0;
    }

    function goTo(index, updateHash) {
        if (index < 0 || index >= total || index === current) return;

        slides[current].classList.remove('active');
        if (index > current) {
            slides[current].classList.add('prev');
        }

        current = index;

        slides[current].classList.remove('prev');
        slides[current].classList.add('active');

        if (updateHash !== false) {
            history.replaceState(null, '', '#' + slideId(current));
        }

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

    function updateFsIcons() {
        var isFs = !!document.fullscreenElement;
        if (fsBtn) fsBtn.classList.toggle('active', isFs);
        if (fsIconExpand) fsIconExpand.style.display = isFs ? 'none' : '';
        if (fsIconCollapse) fsIconCollapse.style.display = isFs ? '' : 'none';
    }

    function toggleFullscreen() {
        if (!fsSupported) return;
        if (document.fullscreenElement) {
            document.exitFullscreen();
        } else {
            var el = document.documentElement;
            if (el.requestFullscreen) {
                el.requestFullscreen();
            } else if (el.webkitRequestFullscreen) {
                el.webkitRequestFullscreen();
            }
        }
    }

    document.addEventListener('fullscreenchange', updateFsIcons);
    document.addEventListener('webkitfullscreenchange', updateFsIcons);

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
            case 'f':
            case 'F':
                e.preventDefault();
                toggleFullscreen();
                break;
        }
    });

    prevBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        prev();
    });
    nextBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        next();
    });
    if (fsBtn) {
        fsBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            toggleFullscreen();
        });
    }

    document.addEventListener('touchstart', function (e) {
        touchStartX = e.changedTouches[0].screenX;
        touchStartY = e.changedTouches[0].screenY;
        isSwiping = false;
    }, { passive: true });

    document.addEventListener('touchmove', function (e) {
        var dx = e.changedTouches[0].screenX - touchStartX;
        var dy = e.changedTouches[0].screenY - touchStartY;
        if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
            isSwiping = true;
        }
    }, { passive: true });

    document.addEventListener('touchend', function (e) {
        var dx = e.changedTouches[0].screenX - touchStartX;
        var dy = e.changedTouches[0].screenY - touchStartY;

        if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
            isSwiping = true;
            if (dx < 0) next();
            else prev();
        }
    }, { passive: true });

    document.addEventListener('click', function (e) {
        if (isSwiping) {
            isSwiping = false;
            return;
        }
        if (e.target.closest('.nav')) return;
        var x = e.clientX / window.innerWidth;
        if (x > 0.7) next();
        else if (x < 0.3) prev();
    });

    window.addEventListener('hashchange', function () {
        goTo(indexFromHash(), false);
    });

    slides.forEach(function (slide, i) {
        if (!slide.id) slide.id = 'slide-' + (i + 1);
    });

    current = indexFromHash();
    slides.forEach(function (slide, i) {
        slide.classList.toggle('active', i === current);
        slide.classList.toggle('prev', i < current);
    });
    history.replaceState(null, '', '#' + slideId(current));
    updateUI();
    updateFsIcons();

    if (fsBtn && (!fsSupported || isStandalone)) {
        fsBtn.style.display = 'none';
    }
})();
