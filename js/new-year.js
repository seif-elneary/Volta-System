/* =========================================
   VOLTA - NEW YEAR 2027
   شريط "Welcome 2027" + تلج نازل + ميوزك هادية
   بيظهر لحد آخر يوم في SHOW_UNTIL وبعدها بيختفي لوحده
========================================= */

(function() {

    "use strict";

    var SHOW_UNTIL = new Date(2027, 0, 15, 23, 59, 59);

    if (new Date() > SHOW_UNTIL) return;
    if (window.__voltaNewYear) return;
    window.__voltaNewYear = true;

    var DISMISS_KEY = "voltaNewYear2027Closed";

    /* =========================
       STYLES
    ========================= */

    var css = "" +
        ".ny-banner{position:relative;overflow:hidden;" +
        "background:linear-gradient(120deg,#243447 0%,#365f83 50%,#4f7ea8 100%);" +
        "color:#fff;text-align:center;padding:14px 48px;direction:ltr;" +
        "font-family:inherit;animation:nyDrop .6s ease both}" +
        ".ny-banner::before{content:'';position:absolute;inset:0;pointer-events:none;" +
        "background-image:radial-gradient(2px 2px at 12% 30%,rgba(255,255,255,.8),transparent 60%)," +
        "radial-gradient(1.5px 1.5px at 28% 70%,rgba(255,255,255,.6),transparent 60%)," +
        "radial-gradient(2px 2px at 72% 25%,rgba(255,255,255,.8),transparent 60%)," +
        "radial-gradient(1.5px 1.5px at 88% 65%,rgba(255,255,255,.6),transparent 60%)," +
        "radial-gradient(1.5px 1.5px at 50% 85%,rgba(255,255,255,.5),transparent 60%);" +
        "animation:nyTwinkle 3s ease-in-out infinite alternate}" +
        ".ny-title{position:relative;margin:0;font-weight:800;letter-spacing:1px;" +
        "font-size:clamp(18px,3.2vw,28px);line-height:1.25}" +
        ".ny-year{background:linear-gradient(90deg,#f6c56a,#fff3d6,#e98b3a,#f6c56a);" +
        "background-size:300% 100%;-webkit-background-clip:text;background-clip:text;" +
        "color:transparent;animation:nyShine 4s linear infinite}" +
        ".ny-sub{position:relative;margin:2px 0 0;direction:rtl;font-size:clamp(12px,1.8vw,14px);" +
        "opacity:.85;font-weight:600}" +
        ".ny-close{position:absolute;top:50%;right:12px;transform:translateY(-50%);" +
        "width:30px;height:30px;border-radius:50%;display:grid;place-items:center;" +
        "background:rgba(255,255,255,.15);color:#fff;font-size:18px;line-height:1;" +
        "border:none;cursor:pointer;transition:background .2s}" +
        ".ny-close:hover{background:rgba(255,255,255,.3)}" +
        ".ny-by{position:absolute;left:16px;top:50%;transform:translateY(-50%);" +
        "display:inline-flex;align-items:center;gap:8px;padding:6px 16px;border-radius:999px;" +
        "border:1px solid rgba(246,197,106,.65);background:rgba(10,20,35,.25);" +
        "box-shadow:0 0 18px rgba(246,197,106,.25),inset 0 0 10px rgba(246,197,106,.12);" +
        "white-space:nowrap;direction:ltr}" +
        ".ny-by small{font-size:10px;font-weight:700;letter-spacing:3px;color:#fff;opacity:.8}" +
        ".ny-by b{font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:700;" +
        "font-size:19px;letter-spacing:.5px;" +
        "background:linear-gradient(90deg,#f6c56a,#fff3d6,#e9b04a,#f6c56a);background-size:300% 100%;" +
        "-webkit-background-clip:text;background-clip:text;color:transparent;" +
        "animation:nyShine 5s linear infinite}" +
        "@media (max-width:640px){.ny-by{position:relative;left:auto;top:auto;transform:none;" +
        "margin-top:8px;padding:4px 14px}.ny-by b{font-size:16px}}" +
        ".ny-music{position:fixed;left:20px;bottom:20px;z-index:3000;width:46px;height:46px;" +
        "border-radius:50%;display:grid;place-items:center;line-height:1;padding:0;" +
        "background:linear-gradient(135deg,#365f83,#4f7ea8);color:#fff;border:1px solid rgba(246,197,106,.6);" +
        "box-shadow:0 8px 22px rgba(36,52,71,.3);cursor:pointer;transition:transform .2s}" +
        ".ny-music:hover{transform:scale(1.07)}" +
        ".ny-music:not(.is-on){opacity:.75}" +
        ".ny-music.is-on{animation:nyPulse 2.4s ease-in-out infinite}" +
        "@keyframes nyPulse{0%,100%{box-shadow:0 8px 22px rgba(36,52,71,.3),0 0 0 0 rgba(246,197,106,.45)}" +
        "50%{box-shadow:0 8px 22px rgba(36,52,71,.3),0 0 0 8px rgba(246,197,106,0)}}" +
        ".ny-snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:900}" +
        "@keyframes nyShine{to{background-position:300% 0}}" +
        "@keyframes nyTwinkle{from{opacity:.5}to{opacity:1}}" +
        "@keyframes nyDrop{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:none}}" +
        "@media (prefers-reduced-motion:reduce){.ny-banner,.ny-banner::before,.ny-year,.ny-by b,.ny-music.is-on{animation:none}}";

    var style = document.createElement("style");
    style.id = "ny-style";
    style.textContent = css;
    document.head.appendChild(style);

    /* =========================
       BANNER
    ========================= */

    function isClosed() {
        try {
            return sessionStorage.getItem(DISMISS_KEY) === "1";
        } catch (e) {
            return false;
        }
    }

    function addBanner() {

        if (isClosed()) return;

        var banner = document.createElement("div");
        banner.className = "ny-banner";
        banner.setAttribute("role", "note");
        banner.innerHTML =
            '<p class="ny-title">✨ Welcome <span class="ny-year">2027</span> ✨</p>' +
            '<p class="ny-sub">كل سنة وانتم طيبين 🎉</p>' +
            '<span class="ny-by"><small>ENG</small><b>Seif Elneary</b></span>' +
            '<button type="button" class="ny-close" aria-label="إغلاق">×</button>';

        banner.querySelector(".ny-close").addEventListener("click", function() {
            banner.remove();
            try {
                sessionStorage.setItem(DISMISS_KEY, "1");
            } catch (e) {}
        });

        var navbar = document.querySelector(".navbar");

        if (navbar && navbar.parentNode) {
            navbar.parentNode.insertBefore(banner, navbar.nextSibling);
        } else {
            document.body.insertBefore(banner, document.body.firstChild);
        }
    }

    /* =========================
       SNOW
    ========================= */

    function startSnow() {

        if (
            window.matchMedia &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) return;

        var canvas = document.createElement("canvas");
        canvas.className = "ny-snow";
        canvas.setAttribute("aria-hidden", "true");
        document.body.appendChild(canvas);

        var ctx = canvas.getContext("2d");
        if (!ctx) return;

        var flakes = [];
        var width = 0;
        var height = 0;
        var running = true;
        var last = 0;

        function makeFlake(randomY) {
            var r = 1.2 + Math.random() * 2.8;
            return {
                x: Math.random() * width,
                y: randomY ? Math.random() * height : -10,
                r: r,
                speed: 25 + r * 14 + Math.random() * 15,
                drift: Math.random() * Math.PI * 2,
                sway: 0.4 + Math.random() * 0.8,
                alpha: 0.55 + Math.random() * 0.4
            };
        }

        function resize() {
            var dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            var target = Math.min(80, Math.max(25, Math.round(width * height / 12000)));
            while (flakes.length < target) flakes.push(makeFlake(true));
            flakes.length = target;
        }

        function draw(now) {

            if (!running) return;

            var dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
            last = now;

            var light = !document.body.classList.contains("dark-mode");

            ctx.clearRect(0, 0, width, height);

            for (var i = 0; i < flakes.length; i++) {
                var f = flakes[i];

                f.y += f.speed * dt;
                f.drift += dt * f.sway;
                f.x += Math.sin(f.drift) * 18 * dt;

                if (f.y > height + 10) {
                    flakes[i] = makeFlake(false);
                    continue;
                }
                if (f.x > width + 10) f.x = -10;
                if (f.x < -10) f.x = width + 10;

                ctx.beginPath();
                ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
                ctx.fillStyle = "rgba(255,255,255," + f.alpha + ")";
                ctx.fill();

                if (light) {
                    ctx.lineWidth = 0.8;
                    ctx.strokeStyle = "rgba(79,126,168," + (f.alpha * 0.45) + ")";
                    ctx.stroke();
                }
            }

            requestAnimationFrame(draw);
        }

        window.addEventListener("resize", resize);

        document.addEventListener("visibilitychange", function() {
            if (document.hidden) {
                running = false;
            } else if (!running) {
                running = true;
                last = 0;
                requestAnimationFrame(draw);
            }
        });

        resize();
        requestAnimationFrame(draw);
    }

    /* =========================
       MUSIC (بتتعمل بالكود، مفيش ملف صوت)
    ========================= */

    var MUSIC_KEY = "voltaNewYearMusic";

    function startMusicControls() {

        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;

        var wantOn = true;
        try {
            wantOn = localStorage.getItem(MUSIC_KEY) !== "off";
        } catch (e) {}

        var ctx = null;
        var master = null;
        var bus = null;
        var timer = null;
        var nextTime = 0;
        var step = 0;
        var playing = false;

        var BEAT = 0.75;
        var CHORDS = [
            [130.81, 164.81, 196.00, 246.94],
            [110.00, 130.81, 164.81, 196.00],
            [87.31, 110.00, 130.81, 164.81],
            [98.00, 123.47, 146.83, 164.81]
        ];
        var MELODY = [
            [523.25, 659.25, 783.99, 987.77, 587.33],
            [440.00, 523.25, 659.25, 783.99, 587.33],
            [349.23, 440.00, 523.25, 659.25, 783.99],
            [392.00, 493.88, 587.33, 659.25, 783.99]
        ];

        var button = document.createElement("button");
        button.type = "button";
        button.className = "ny-music";
        document.body.appendChild(button);

        function paint() {
            button.innerHTML =
                '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
                'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>' +
                (playing ? "" : '<line x1="3" y1="3" x2="21" y2="21"/>') +
                "</svg>";
            button.classList.toggle("is-on", playing);
            button.setAttribute(
                "aria-label",
                playing ? "إيقاف الموسيقى" : "تشغيل الموسيقى"
            );
        }

        function setup() {
            ctx = new AC();

            master = ctx.createGain();
            master.gain.value = 0;
            master.connect(ctx.destination);

            var filter = ctx.createBiquadFilter();
            filter.type = "lowpass";
            filter.frequency.value = 2200;
            filter.connect(master);

            var delay = ctx.createDelay(2);
            delay.delayTime.value = 0.45;
            var feedback = ctx.createGain();
            feedback.gain.value = 0.32;
            var wet = ctx.createGain();
            wet.gain.value = 0.35;
            delay.connect(feedback);
            feedback.connect(delay);
            delay.connect(wet);
            wet.connect(filter);

            bus = ctx.createGain();
            bus.connect(filter);
            bus.connect(delay);
        }

        function pad(freq, time, length) {
            for (var d = -1; d <= 1; d += 2) {
                var osc = ctx.createOscillator();
                var g = ctx.createGain();
                osc.type = "sine";
                osc.frequency.value = freq;
                osc.detune.value = d * 6;
                g.gain.setValueAtTime(0, time);
                g.gain.linearRampToValueAtTime(0.035, time + 1.6);
                g.gain.setValueAtTime(0.035, time + length - 1.2);
                g.gain.linearRampToValueAtTime(0, time + length + 0.8);
                osc.connect(g);
                g.connect(bus);
                osc.start(time);
                osc.stop(time + length + 1);
            }
        }

        function bell(freq, time) {
            var osc = ctx.createOscillator();
            var over = ctx.createOscillator();
            var g = ctx.createGain();
            var g2 = ctx.createGain();
            osc.type = "sine";
            over.type = "sine";
            osc.frequency.value = freq;
            over.frequency.value = freq * 2;
            g.gain.setValueAtTime(0, time);
            g.gain.linearRampToValueAtTime(0.05, time + 0.02);
            g.gain.exponentialRampToValueAtTime(0.0008, time + 2.6);
            g2.gain.value = 0.25;
            osc.connect(g);
            over.connect(g2);
            g2.connect(g);
            g.connect(bus);
            osc.start(time);
            over.start(time);
            osc.stop(time + 2.8);
            over.stop(time + 2.8);
        }

        function schedule() {
            while (nextTime < ctx.currentTime + 1.2) {
                var bar = Math.floor(step / 8) % CHORDS.length;
                var beat = step % 8;

                if (beat === 0) {
                    CHORDS[bar].forEach(function(f) {
                        pad(f, nextTime, BEAT * 8);
                    });
                }

                var chance = beat % 2 === 0 ? 0.7 : 0.25;
                if (Math.random() < chance) {
                    var notes = MELODY[bar];
                    bell(notes[Math.floor(Math.random() * notes.length)], nextTime);
                }

                nextTime += BEAT;
                step++;
            }
        }

        function play() {
            if (!ctx) setup();
            if (ctx.state === "suspended") ctx.resume();
            if (!timer) {
                nextTime = ctx.currentTime + 0.1;
                step = 0;
                schedule();
                timer = setInterval(schedule, 300);
            }
            master.gain.cancelScheduledValues(ctx.currentTime);
            master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
            master.gain.linearRampToValueAtTime(0.4, ctx.currentTime + 2.5);
            playing = true;
            paint();
        }

        function stop() {
            if (ctx) {
                master.gain.cancelScheduledValues(ctx.currentTime);
                master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
                master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6);
                setTimeout(function() {
                    if (!playing) {
                        clearInterval(timer);
                        timer = null;
                        ctx.suspend();
                    }
                }, 700);
            }
            playing = false;
            paint();
        }

        function save(on) {
            try {
                localStorage.setItem(MUSIC_KEY, on ? "on" : "off");
            } catch (e) {}
        }

        button.addEventListener("click", function(event) {
            event.stopPropagation();
            removeFirstTouch();
            if (playing) {
                stop();
                save(false);
            } else {
                play();
                save(true);
            }
        });

        function firstTouch(event) {
            var t = event && event.target;
            if (t && t.closest && t.closest(".ny-music")) return;
            removeFirstTouch();
            if (wantOn && !playing) play();
        }

        function removeFirstTouch() {
            document.removeEventListener("pointerdown", firstTouch, true);
            document.removeEventListener("keydown", firstTouch, true);
        }

        document.addEventListener("pointerdown", firstTouch, true);
        document.addEventListener("keydown", firstTouch, true);

        document.addEventListener("visibilitychange", function() {
            if (!ctx) return;
            if (document.hidden) {
                ctx.suspend();
            } else if (playing) {
                ctx.resume();
            }
        });

        paint();
    }

    function init() {
        addBanner();
        startSnow();
        startMusicControls();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }

})();
