(function () {
    'use strict';

    if (window.vortexApkParityLoaded) return;
    window.vortexApkParityLoaded = true;

    if (window.Lampa && Lampa.Manifest) {
        Lampa.Manifest.plugins = Lampa.Manifest.plugins || [];
        Lampa.Manifest.plugins.push({
            type: 'other',
            version: '1.0.2',
            name: 'VORTEX TV',
            description: 'Офіційна збірка VORTEX (Imperial Aurora + Обрій TV + Turbo)',
            component: 'vortex_tv'
        });
    }

    if (!localStorage.getItem('vortex_tv_init')) {
        localStorage.setItem('vortex_tv_init', '1');
        localStorage.setItem('video_quality_default', '1080');
        localStorage.setItem('playlist_next', 'true');
        localStorage.setItem('proxy_tmdb', 'true');
    }

    window.applyVortexStyles = function () {
        var isTurbo = localStorage.getItem('vortex_turbo') === '1';
        var noSnow = localStorage.getItem('vortex_nosnow') === '1';

        var st = document.getElementById('vortex-master-style');
        if (!st) {
            st = document.createElement('style');
            st.id = 'vortex-master-style';
            document.body.appendChild(st);
        } else if (document.body.lastElementChild !== st) {
            document.body.appendChild(st);
        }

        var cleanCss =
            '::-webkit-scrollbar { display: none !important; width: 0 !important; height: 0 !important; } ' +
            '.menu__item[data-action="console"], ' +
            '.menu__item[data-action="about"], ' +
            '.menu__item[data-action="shots"], ' +
            '.menu__item[data-action="mytorrents"], ' +
            '.menu__item[data-action="sport"], ' +
            '.menu__item[data-action="timetable"], ' +
            '.menu__item[data-action="feed"], ' +
            '.menu__item[data-action="person"], ' +
            '.menu__item[data-action="subscribes"], ' +
            '.head__action.open--notice, ' +
            '.head__action.open--broadcast, ' +
            '.full-start__reactions, ' +
            '.button--trailer, ' +
            '.button--share, ' +
            '.button--download, ' +
            '.button--torrent, ' +
            '.open--torrent, ' +
            '.button--history, ' +
            '.full-person, ' +
            '.full-reviews, ' +
            '.ad-server { display: none !important; opacity: 0 !important; pointer-events: none !important; } ' +
            '::selection { background: #FFD700 !important; color: #06070B !important; } ' +
            'input, textarea { caret-color: #FFD700 !important; } ';

        var auroraCss =
            'body, .wrap__content { background: radial-gradient(ellipse at 50% -10%, #242942 0%, #111420 45%, #06070B 100%) fixed !important; background-color: #06070B !important; } ' +
            '.items-line__title { border-left: 4px solid #FFD700 !important; padding-left: 12px !important; font-weight: 900 !important; letter-spacing: 0.6px !important; text-shadow: 0 2px 12px rgba(255,215,0,0.28) !important; } ' +
            '.card__view { border-radius: 18px !important; border: 1px solid rgba(255,255,255,0.16) !important; border-top: 2px solid rgba(255,255,255,0.48) !important; box-shadow: 0 10px 24px rgba(0,0,0,0.65) !important; transition: transform 0.24s cubic-bezier(0.22,1,0.36,1), border-color 0.24s ease, box-shadow 0.24s ease !important; } ' +
            '.card.focus .card__view, .card:hover .card__view { border-color: #FFD700 !important; transform: translateY(-5px) scale(1.04) !important; box-shadow: 0 14px 32px rgba(255,215,0,0.38), 0 0 0 1.5px #FFD700 !important; } ' +
            '.card__vote { background: linear-gradient(135deg, #FFE259 0%, #FFA751 100%) !important; color: #06070B !important; border: none !important; border-radius: 10px !important; font-weight: 900 !important; box-shadow: 0 4px 12px rgba(255,180,0,0.45) !important; } ' +
            '.card__progressbar, .card__progressbar-body { border-radius: 6px !important; overflow: hidden !important; } ' +
            '.card__progressbar-body { background: linear-gradient(90deg, #FFD700, #FFA751) !important; } ' +
            '.full-start__button { border-radius: 15px !important; border: 1px solid rgba(255,215,0,0.28) !important; background: linear-gradient(145deg, #1A1D2B 0%, #10121B 100%) !important; box-shadow: 0 6px 16px rgba(0,0,0,0.45) !important; } ' +
            '.full-start__button.focus, .simple-button.focus, .head__action.focus, .menu__item.focus, .settings-folder.focus, .selectbox-item.focus { ' +
            '  background: linear-gradient(135deg, #FFF099 0%, #FFD700 50%, #F59E0B 100%) !important; ' +
            '  color: #06070B !important; font-weight: 900 !important; border-radius: 15px !important; ' +
            '  box-shadow: 0 6px 22px rgba(255,215,0,0.5) !important; ' +
            '} ' +
            '.menu__list, .settings__content, .selectbox__content, .modal__content { ' +
            '  background: linear-gradient(160deg, #181B29 0%, #0A0B10 100%) !important; ' +
            '  border: 1.5px solid rgba(255,215,0,0.3) !important; border-radius: 22px !important; ' +
            '  box-shadow: 0 20px 50px rgba(0,0,0,0.85) !important; ' +
            '} ' +
            '.full-start__pg, .full-start__status { background: rgba(255,215,0,0.12) !important; border: 1px solid rgba(255,215,0,0.5) !important; color: #FFD700 !important; border-radius: 9px !important; font-weight: 800 !important; } ';

        var turboCss =
            'body, .wrap__content { background: #090A0E !important; background-image: none !important; } ' +
            '*, *::before, *::after { transition-duration: 0s !important; animation-duration: 0s !important; box-shadow: none !important; text-shadow: none !important; filter: none !important; backdrop-filter: none !important; } ' +
            'canvas, .full-start__background, .background, .layer--wheight::before { display: none !important; } ' +
            '.items-line { contain: layout style !important; } ' +
            '.card.focus .card__view, .card:hover .card__view { outline: 2.5px solid #00E676 !important; border-color: #00E676 !important; transform: none !important; } ' +
            '.full-start__button.focus, .simple-button.focus, .head__action.focus, .menu__item.focus, .settings-folder.focus, .selectbox-item.focus { background: #00E676 !important; color: #06070B !important; font-weight: 900 !important; } ';

        var snowCss = noSnow ? 'canvas { display: none !important; } ' : '';

        st.innerHTML = cleanCss + (isTurbo ? turboCss : auroraCss) + snowCss;
    };
    function singleAction(el, callback) {
        var lastTime = 0;
        function handler(e) {
            if (e) {
                e.preventDefault();
                e.stopPropagation();
                if (e.stopImmediatePropagation) e.stopImmediatePropagation();
            }
            var now = Date.now();
            if (now - lastTime < 450) return;
            lastTime = now;
            callback();
        }
        el.addEventListener('hover:enter', handler, true);
        el.addEventListener('click', handler, true);
    }

    function initVortexTV() {
        window.applyVortexStyles();

        if (window.Lampa && Lampa.Utils && !window.vortexPluginsInjected) {
            window.vortexPluginsInjected = true;
            Lampa.Utils.putScriptAsync([
                'https://' + 'fikus-sup4ik.github.io/ADVENT-CINEMA.io/advent-cinema.js',
                'https://' + 'tvigl.github.io/plugins/new_year2.js',
                'https://' + 'fikus-sup4ik.github.io/sneg.io/sugrob',
                'https://' + 'obriytv.xyz/tv.js'
            ], function () {});
        }

        setInterval(function () {
            if (document.body) window.applyVortexStyles();

            if (localStorage.getItem('vortex_turbo') !== '1') {
                document.querySelectorAll('.card__vote').forEach(function (el) {
                    if (!el.dataset.vTop && parseFloat(el.innerText) >= 8.0) {
                        el.dataset.vTop = '1';
                        el.style.boxShadow = '0 0 14px rgba(0, 230, 118, 0.85)';
                        el.style.border = '1.5px solid #00E676';
                    }
                });
            }

            var setList = document.querySelector('.settings__body .scroll__body');
            if (!setList) return;

            if (!document.getElementById('vortex-turbo-btn')) {
                var tb = document.createElement('div');
                tb.id = 'vortex-turbo-btn';
                tb.className = 'settings-folder selector';
                function updTb() {
                    var on = localStorage.getItem('vortex_turbo') === '1';
                    tb.innerHTML = '<div class="settings-folder__icon">⚡</div><div class="settings-folder__name">Турборежим VORTEX <span style="color:' + (on ? '#00E676' : '#888') + ';font-weight:bold;margin-left:8px;">[' + (on ? 'УВІМК' : 'ВИМК') + ']</span></div>';
                }
                updTb();
                singleAction(tb, function () {
                    var nxt = localStorage.getItem('vortex_turbo') !== '1';
                    localStorage.setItem('vortex_turbo', nxt ? '1' : '0');
                    localStorage.setItem('animation', nxt ? 'false' : 'true');
                    localStorage.setItem('poster_size', nxt ? 'w200' : 'w300');
                    window.applyVortexStyles();
                    updTb();
                    if (window.Lampa && Lampa.Noty) {
                        Lampa.Noty.show(nxt ? '⚡ Турборежим VORTEX УВІМКНЕНО' : '✨ Звичайний режим VORTEX');
                    }
                });
                setList.appendChild(tb);
            }

            if (!document.getElementById('vortex-snow-btn')) {
                var sn = document.createElement('div');
                sn.id = 'vortex-snow-btn';
                sn.className = 'settings-folder selector';
                function updSn() {
                    var on = localStorage.getItem('vortex_nosnow') !== '1';
                    sn.innerHTML = '<div class="settings-folder__icon">❄️</div><div class="settings-folder__name">Святковий сніг <span style="color:' + (on ? '#00E676' : '#888') + ';font-weight:bold;margin-left:8px;">[' + (on ? 'УВІМК' : 'ВИМК') + ']</span></div>';
                }
                updSn();
                singleAction(sn, function () {
                    var nxtOff = localStorage.getItem('vortex_nosnow') !== '1';
                    localStorage.setItem('vortex_nosnow', nxtOff ? '1' : '0');
                    window.applyVortexStyles();
                    updSn();
                });
                setList.appendChild(sn);
            }
        }, 800);
    }

    if (window.appready) {
        initVortexTV();
    } else if (window.Lampa && Lampa.Listener) {
        Lampa.Listener.follow('app', function (e) {
            if (e.type === 'ready') initVortexTV();
        });
    } else {
        setTimeout(initVortexTV, 1500);
    }
})();
