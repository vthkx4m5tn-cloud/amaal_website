
function addToCart(productName) {
    const current = parseInt(localStorage.getItem("cartCount") || "0", 10);
    const next = current + 1;
    localStorage.setItem("cartCount", String(next));


    if (window.updateCartBadge) window.updateCartBadge();

    if (window.toastr) toastr.success("تمت الإضافة للسلة: " + productName);
    else alert("Added to cart: " + productName);
}

document.addEventListener("click", function (e) {
    const btn = e.target.closest(".btn-add-cart");
    if (!btn) return;

    const name = btn.getAttribute("data-product") || "منتج";
    addToCart(name);
});
