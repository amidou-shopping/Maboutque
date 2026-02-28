// PANIER (fonctionnalité bloquée pour l'instant)
let cart = [];

function addToCart() {
    alert("Les produits que vous voulez commander ne sont pas disponibles.");
}

// Mettre à jour le panier (vidé pour l'instant)
function updateCart() {
    const cartItems = document.getElementById("cart-items");
    cartItems.innerHTML = "";
    document.getElementById("cart-total").innerText = 0;
    document.getElementById("cart-count").innerText = 0;
}

// Paiement bloqué
function checkout() {
    alert("Les produits que vous voulez commander ne sont pas disponibles.");
}

// Hover pro sur les cartes (optionnel si tu veux un effet JS en plus du CSS)
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = "translateY(-5px) scale(1.03)";
        card.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = "translateY(0) scale(1)";
        card.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";
    });
});