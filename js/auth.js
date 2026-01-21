function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

function setInvalid(input, msg) {
    input.classList.add("is-invalid");
    const fb = input.parentElement.querySelector(".invalid-feedback") || input.nextElementSibling;
    if (fb) fb.textContent = msg;
}

function clearInvalid(form) {
    form.querySelectorAll(".is-invalid").forEach(el => el.classList.remove("is-invalid"));
}

document.addEventListener("submit", function (e) {
    const form = e.target;

    if (form.id === "loginForm") {
        e.preventDefault();
        clearInvalid(form);

        const email = document.getElementById("loginEmail");
        const pass = document.getElementById("loginPassword");

        let ok = true;

        if (!isValidEmail(email.value)) {
            setInvalid(email, "أدخل بريد إلكتروني صحيح.");
            ok = false;
        }
        if ((pass.value || "").length < 8) {
            setInvalid(pass, "كلمة المرور يجب أن تكون 8 أحرف أو أكثر.");
            ok = false;
        }

        if (ok) {
            if (window.toastr) toastr.success("تم تسجيل الدخول بنجاح");
            form.reset();
        } else {
            if (window.toastr) toastr.error("تأكد من البيانات ثم حاول مرة أخرى.");
        }
    }

    if (form.id === "signupForm") {
        e.preventDefault();
        clearInvalid(form);

        const name = document.getElementById("signupName");
        const email = document.getElementById("signupEmail");
        const pass = document.getElementById("signupPassword");
        const confirm = document.getElementById("signupConfirm");

        let ok = true;

        if ((name.value || "").trim().length < 2) {
            setInvalid(name, "اكتب اسمًا (حرفين على الأقل).");
            ok = false;
        }
        if (!isValidEmail(email.value)) {
            setInvalid(email, "أدخل بريد إلكتروني صحيح.");
            ok = false;
        }
        if ((pass.value || "").length < 8) {
            setInvalid(pass, "كلمة المرور يجب أن تكون 8 أحرف أو أكثر.");
            ok = false;
        }
        if (confirm.value !== pass.value) {
            setInvalid(confirm, "تأكيد كلمة المرور غير مطابق.");
            ok = false;
        }

        if (ok) {
            if (window.toastr) toastr.success("تم إنشاء الحساب بنجاح");
            form.reset();
        } else {
            if (window.toastr) toastr.error("راجع الحقول ثم أعد المحاولة.");
        }
    }
});
