/* =========================================
   VOLTA - NEW YEAR 2027
   شريط "Welcome 2027" + تلج نازل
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
        ".ny-by{position:absolute;left:14px;top:50%;transform:translateY(-50%);" +
        "padding:5px 12px;border-radius:999px;border:1px solid rgba(246,197,106,.5);" +
        "background:rgba(255,255,255,.08);color:#f6c56a;font-size:13px;font-weight:700;" +
        "letter-spacing:.3px;white-space:nowrap}" +
        "@media (max-width:640px){.ny-by{position:relative;left:auto;top:auto;transform:none;" +
        "display:inline-block;margin-top:6px;font-size:12px;padding:3px 10px}}" +
        ".ny-snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:900}" +
        "@keyframes nyShine{to{background-position:300% 0}}" +
        "@keyframes nyTwinkle{from{opacity:.5}to{opacity:1}}" +
        "@keyframes nyDrop{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:none}}" +
        "@media (prefers-reduced-motion:reduce){.ny-banner,.ny-banner::before,.ny-year{animation:none}}";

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
            '<span class="ny-by">ENG Seif Elneary</span>' +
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

    function init() {
        addBanner();
        startSnow();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }

})();
