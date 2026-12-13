/* =========================================
   VOLTA - SUPPORT POPUP
   Describe the problem, then send it on WhatsApp.
========================================= */

(function () {

    const SUPPORT_NUMBER = "201012087282";

    const card = document.getElementById("supportCard");
    if (!card) return;

    const overlay = document.createElement("div");
    overlay.className = "support-overlay";
    overlay.id = "supportOverlay";
    overlay.innerHTML = `
        <div class="support-modal" role="dialog" aria-modal="true" aria-labelledby="supportTitle">

            <button type="button" class="support-close" id="supportClose" aria-label="إغلاق">✕</button>

            <div class="support-head">
                <img class="support-head-logo" src="assets/se-logo.webp" alt="SE Logo">
                <div>
                    <span class="support-engineer" id="supportTitle"><bdi>Eng/Seif Elneary</bdi></span>
                    <span class="support-sub">الدعم الفني | Volta</span>
                </div>
            </div>

            <label class="support-label" for="supportMessage">اوصف مشكلتك</label>
            <textarea class="support-textarea" id="supportMessage" placeholder="اكتب المشكلة أو الدعم اللي محتاجه بالتفصيل..."></textarea>
            <span class="support-error" id="supportError">من فضلك اكتب المشكلة الأول</span>

            <button type="button" class="support-send" id="supportSend">إرسال عبر واتساب ↗</button>

        </div>
    `;
    document.body.appendChild(overlay);

    const messageInput = document.getElementById("supportMessage");
    const errorText = document.getElementById("supportError");

    function openSupport(event) {
        if (event) event.preventDefault();
        overlay.classList.add("show");
        setTimeout(function () { messageInput.focus(); }, 50);
    }

    function closeSupport() {
        overlay.classList.remove("show");
        errorText.classList.remove("show");
        messageInput.classList.remove("error");
    }

    function sendSupport() {

        const problem = messageInput.value.trim();

        if (!problem) {
            errorText.classList.add("show");
            messageInput.classList.add("error");
            messageInput.focus();
            return;
        }

        const now = new Date();
        const date = now.toLocaleDateString("ar-EG", { year: "numeric", month: "2-digit", day: "2-digit" });
        const time = now.toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" });

        let message =
            "🛟 *طلب دعم فني | VOLTA*\n" +
            "━━━━━━━━━━━━━━━━━━\n\n";

        message +=
            "📅 *التاريخ:* " + date + "\n" +
            "⏰ *الوقت:* " + time + "\n\n" +
            "📝 *المشكلة:*\n" + problem + "\n\n" +
            "━━━━━━━━━━━━━━━━━━";

        const url = "https://wa.me/" + SUPPORT_NUMBER + "?text=" + encodeURIComponent(message);

        const opened = window.open(url, "_blank");
        if (!opened) {
            window.location.href = url;
        }

        messageInput.value = "";
        closeSupport();
    }

    card.addEventListener("click", openSupport);
    document.getElementById("supportClose").addEventListener("click", closeSupport);
    document.getElementById("supportSend").addEventListener("click", sendSupport);

    overlay.addEventListener("click", function (event) {
        if (event.target === overlay) closeSupport();
    });

    messageInput.addEventListener("input", function () {
        errorText.classList.remove("show");
        messageInput.classList.remove("error");
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && overlay.classList.contains("show")) closeSupport();
    });

})();
