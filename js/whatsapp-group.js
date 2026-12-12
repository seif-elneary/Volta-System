/* =========================================
   VOLTA - WHATSAPP GROUP
   Copies the order message, then opens the group.
========================================= */

const WHATSAPP_GROUP_LINK = "https://chat.whatsapp.com/GWXX8wTh9jv6wW0YmbqDQH";


function copyTextToClipboard(text) {

    let copied = false;

    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.cssText =
        "position:fixed;top:0;left:0;opacity:0;pointer-events:none;";

    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, text.length);

    try {
        copied = document.execCommand("copy");
    } catch (error) {
        copied = false;
    }

    document.body.removeChild(textarea);

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(function () {});
        copied = true;
    }

    return copied;
}


function showGroupToast(text) {

    let toast = document.getElementById("voltaGroupToast");

    if (!toast) {
        toast = document.createElement("div");
        toast.id = "voltaGroupToast";
        toast.style.cssText =
            "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);" +
            "background:#111;color:#fff;padding:12px 18px;border-radius:12px;" +
            "font-size:15px;z-index:99999;direction:rtl;text-align:center;" +
            "box-shadow:0 6px 20px rgba(0,0,0,.25);max-width:90%;";
        document.body.appendChild(toast);
    }

    toast.textContent = text;
    toast.style.display = "block";

    clearTimeout(toast._timer);
    toast._timer = setTimeout(function () {
        toast.style.display = "none";
    }, 4000);
}


function openWhatsAppGroup(message) {

    const copied = copyTextToClipboard(message);

    if (copied) {
        showGroupToast("✅ تم نسخ الطلب، الصقه في الجروب واضغط إرسال");
    } else {
        window.prompt("انسخ الطلب ده والصقه في الجروب:", message);
    }

    const opened = window.open(WHATSAPP_GROUP_LINK, "_blank");

    if (!opened) {
        window.location.href = WHATSAPP_GROUP_LINK;
    }
}
