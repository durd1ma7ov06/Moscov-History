/* ═══════════════════════════════════════════
   DISCOVERING MOSCOW — PRESENTATION ENGINE
   ═══════════════════════════════════════════ */

(() => {
    'use strict';

    const slides = document.querySelectorAll('.slide');
    const total = slides.length;
    let current = 0;
    let locked = false;

    // Init counters
    document.getElementById('totalSlides').textContent = total;

    // Create dots
    const dotsBox = document.getElementById('navDots');
    for (let i = 0; i < total; i++) {
        const d = document.createElement('div');
        d.className = 'nav-dot' + (i === 0 ? ' active' : '');
        d.addEventListener('click', () => go(i));
        dotsBox.appendChild(d);
    }

    // Core navigation
    function go(idx) {
        if (idx === current || locked) return;
        if (idx < 0) idx = total - 1;
        if (idx >= total) idx = 0;
        locked = true;

        slides[current].classList.remove('active');
        resetAnims(slides[current]);

        current = idx;
        slides[current].classList.add('active');

        updateUI();
        setTimeout(() => { locked = false; }, 750);
    }

    window.nextSlide = () => go(current + 1);
    window.prevSlide = () => go(current - 1);

    function updateUI() {
        // Dots
        document.querySelectorAll('.nav-dot').forEach((d, i) => {
            d.classList.toggle('active', i === current);
        });
        // Counter
        document.getElementById('currentSlide').textContent = current + 1;
        // Progress
        const pct = ((current + 1) / total) * 100;
        document.getElementById('progressBar').style.width = pct + '%';
    }

    function resetAnims(slide) {
        slide.querySelectorAll('.anim').forEach(el => {
            el.style.animation = 'none';
            void el.offsetHeight;
            el.style.animation = '';
        });
    }

    // Keyboard
    document.addEventListener('keydown', e => {
        switch(e.key) {
            case 'ArrowRight': case 'ArrowDown': case ' ':
            case 'PageDown':
                e.preventDefault(); go(current + 1); break;
            case 'ArrowLeft': case 'ArrowUp': case 'PageUp':
                e.preventDefault(); go(current - 1); break;
            case 'Home': e.preventDefault(); go(0); break;
            case 'End': e.preventDefault(); go(total - 1); break;
            case 'f': case 'F': case 'F11':
                e.preventDefault(); toggleFS(); break;
        }
    });

    // Wheel (debounced)
    let wt = false;
    document.addEventListener('wheel', e => {
        if (wt) return;
        wt = true;
        setTimeout(() => wt = false, 900);
        e.deltaY > 0 ? go(current + 1) : go(current - 1);
    }, { passive: true });

    // Touch swipe
    let sx = 0, sy = 0;
    document.addEventListener('touchstart', e => {
        sx = e.changedTouches[0].screenX;
        sy = e.changedTouches[0].screenY;
    }, { passive: true });
    document.addEventListener('touchend', e => {
        const dx = sx - e.changedTouches[0].screenX;
        const dy = sy - e.changedTouches[0].screenY;
        if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 55) {
            dx > 0 ? go(current + 1) : go(current - 1);
        }
    }, { passive: true });

    // Fullscreen
    function toggleFS() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(() => {});
        } else {
            document.exitFullscreen();
        }
    }
    document.addEventListener('dblclick', toggleFS);

    // Particles — generate on ALL slides
    slides.forEach(slide => {
        // Ensure a particles container exists
        let box = slide.querySelector('.particles');
        if (!box) {
            box = document.createElement('div');
            box.className = 'particles';
            slide.appendChild(box);
        }
        // Small fast particles
        for (let i = 0; i < 18; i++) {
            const p = document.createElement('span');
            const s = Math.random() * 4 + 1.5;
            const dur = Math.random() * 12 + 8;
            const delay = Math.random() * 6;
            const left = Math.random() * 100;
            const top = Math.random() * 100;
            p.style.cssText = `
                position:absolute; width:${s}px; height:${s}px;
                background:rgba(241,196,15,${Math.random()*0.2+0.05});
                border-radius:50%; left:${left}%; top:${top}%;
                animation:pFloat ${dur}s ease-in-out ${delay}s infinite;
            `;
            box.appendChild(p);
        }
        // Large slow floating orbs for depth
        for (let i = 0; i < 5; i++) {
            const orb = document.createElement('span');
            orb.className = 'particle';
            const s = Math.random() * 8 + 6;
            const dur = Math.random() * 18 + 14;
            const delay = Math.random() * 10;
            const left = Math.random() * 100;
            orb.style.cssText = `
                width:${s}px; height:${s}px; left:${left}%;
                bottom:-10px; animation-duration:${dur}s;
                animation-delay:${delay}s;
            `;
            box.appendChild(orb);
        }
    });

    // Particle keyframe injection
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pFloat {
            0%,100% { transform:translate(0,0) scale(1); opacity:0.2; }
            25% { transform:translate(20px,-30px) scale(1.3); opacity:0.5; }
            50% { transform:translate(-15px,-60px) scale(0.8); opacity:0.3; }
            75% { transform:translate(25px,-40px) scale(1.1); opacity:0.4; }
        }
    `;
    document.head.appendChild(style);

    // Init
    updateUI();
})();
