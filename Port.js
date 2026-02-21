    
        /* ── LOADER ── */
        setTimeout(() => document.getElementById('loader').classList.add('hide'), 2500);

        /* ── CURSOR ── */
        const cur = document.getElementById('cur'), cur2 = document.getElementById('cur2');
        let mx = 0, my = 0, lx = 0, ly = 0;
        document.addEventListener('mousemove', e => {
            mx = e.clientX; my = e.clientY;
            cur.style.left = mx + 'px'; cur.style.top = my + 'px';
        });
        (function tick() {
            lx += (mx - lx) * .13; ly += (my - ly) * .13;
            cur2.style.left = lx + 'px'; cur2.style.top = ly + 'px';
            requestAnimationFrame(tick);
        })();
        document.querySelectorAll('a,button,.proj-card,.cert-card,.about-panel,.arch-layer,.skill-panel').forEach(el => {
            el.addEventListener('mouseenter', () => { cur.classList.add('big'); cur2.classList.add('big') });
            el.addEventListener('mouseleave', () => { cur.classList.remove('big'); cur2.classList.remove('big') });
        });

        /* ── TYPEWRITER ── */
        const phrases = [
            'scalable MERN apps.',
            'secure REST APIs.',
            'full-stack products.',
            'React UIs that ship.',
            'clean backend systems.',
            'end-to-end solutions.'
        ];
        let pi = 0, ci = 0, del = false;
        const tw = document.getElementById('tw');
        function type() {
            const ph = phrases[pi];
            if (!del) { tw.textContent = ph.slice(0, ++ci); if (ci === ph.length) { setTimeout(() => { del = true; type() }, 1800); return } }
            else { tw.textContent = ph.slice(0, --ci); if (ci === 0) { del = false; pi = (pi + 1) % phrases.length } }
            setTimeout(type, del ? 38 : 68);
        }
        setTimeout(type, 3000);

        /* ── COUNTER ── */
        const cObs = new IntersectionObserver(es => {
            es.forEach(e => {
                if (e.isIntersecting && e.target.dataset.count) {
                    const t = +e.target.dataset.count, dur = 1400; let st = null;
                    const step = ts => {
                        if (!st) st = ts; const prog = Math.min((ts - st) / dur, 1);
                        e.target.textContent = Math.floor(prog * t) + '+';
                        if (prog < 1) requestAnimationFrame(step);
                    };
                    requestAnimationFrame(step); cObs.unobserve(e.target);
                }
            });
        }, { threshold: .5 });
        document.querySelectorAll('[data-count]').forEach(el => cObs.observe(el));

        /* ── SCROLL REVEAL ── */
        const ro = new IntersectionObserver(es => {
            es.forEach(e => { if (e.isIntersecting) e.target.classList.add('in') });
        }, { threshold: .08 });
        document.querySelectorAll('.rev,.rev-l,.rev-r,.rev-s').forEach(el => ro.observe(el));

        /* ── SKILL BARS ── */
        const sko = new IntersectionObserver(es => {
            es.forEach(e => {
                if (e.isIntersecting) {
                    e.target.querySelectorAll('.skill-bar').forEach((b, i) =>
                        setTimeout(() => b.style.transform = `scaleX(${b.dataset.w})`, i * 150));
                    sko.unobserve(e.target);
                }
            });
        }, { threshold: .3 });
        const sg = document.getElementById('sg'); if (sg) sko.observe(sg);

        /* ── MAGNETIC BUTTONS ── */
        document.querySelectorAll('.btn-primary,.btn-secondary,.nav-cta,.f-submit').forEach(btn => {
            btn.addEventListener('mousemove', e => {
                const r = btn.getBoundingClientRect();
                btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .14}px,${(e.clientY - r.top - r.height / 2) * .14}px)`;
            });
            btn.addEventListener('mouseleave', () => btn.style.transform = '');
        });

        /* ── ACTIVE NAV ── */
        const navAs = document.querySelectorAll('.nav-links a');
        window.addEventListener('scroll', () => {
            let cur2 = '';
            document.querySelectorAll('section[id]').forEach(s => { if (scrollY >= s.offsetTop - 200) cur2 = s.id });
            navAs.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur2));
        }, { passive: true });

        /* ── FORM ── */
        function handleSend(e) {
            e.preventDefault();
            const b = document.getElementById('sbtn'), t = document.getElementById('sbtn-txt');
            b.style.opacity = '.7'; t.textContent = '$ sending...';
            setTimeout(() => {
                t.textContent = '✔ message_sent.sh';
                b.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
                setTimeout(() => { t.textContent = '$ send_message.sh ↗'; b.style.background = ''; b.style.opacity = '1'; e.target.reset() }, 3000);
            }, 1000);
        }

        /* ── SMOOTH SCROLL ── */
        document.querySelectorAll('a[href^="#"]').forEach(a => {
            a.addEventListener('click', e => {
                const t = document.querySelector(a.getAttribute('href'));
                if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
            });
        });
    