function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

document.addEventListener("submit", function (e) {
    const form = e.target;
    if (form.id !== "contactForm") return;

    e.preventDefault();

    const name = document.getElementById("cName");
    const email = document.getElementById("cEmail");
    const msg = document.getElementById("cMessage");

    [name, email, msg].forEach(x => x.classList.remove("is-invalid"));

    let ok = true;

    if ((name.value || "").trim().length < 2) { name.classList.add("is-invalid"); ok = false; }
    if (!isValidEmail(email.value)) { email.classList.add("is-invalid"); ok = false; }
    if ((msg.value || "").trim().length < 10) { msg.classList.add("is-invalid"); ok = false; }

    if (ok) {
        if (window.toastr) toastr.success("تم إرسال رسالتك بنجاح");
        form.reset();
    } else {
        if (window.toastr) toastr.error("تحقق من البيانات (الاسم/الإيميل/الرسالة).");
    }
});
