
if (window.toastr) {
    toastr.options = {
        closeButton: true,
        progressBar: true,
        positionClass: "toast-bottom-left",
        timeOut: 2500
    };
}

function updateCartBadge() {
    const count = parseInt(localStorage.getItem("cartCount") || "0", 10);
    const badge = document.getElementById("cartBadge");
    if (badge) badge.textContent = count;
}
window.updateCartBadge = updateCartBadge;

document.addEventListener("DOMContentLoaded", updateCartBadge);
window.loadAjaxModal = function (title, url) {

    $("#ajaxModalLabel").text(title);


    $("#ajaxModal .modal-body").html('<div class="py-4 text-center">جارٍ التحميل...</div>');

    $.get(url)
        .done(function (data) {
            $("#ajaxModal .modal-body").html(data);
        })
        .fail(function () {
            $("#ajaxModal .modal-body").html(
                '<div class="alert alert-danger mb-0">تعذر تحميل الملف: <b>' + url + "</b></div>"
            );
        });


    const modal = new bootstrap.Modal(document.getElementById("ajaxModal"));
    modal.show();
};

document.addEventListener("click", function (e) {
    const btn = e.target.closest("[data-ajax-modal]");
    if (!btn) return;

    const title = btn.getAttribute("data-title") || "تفاصيل";
    const url = btn.getAttribute("data-url") || "";
    if (url) window.loadAjaxModal(title, url);
});
