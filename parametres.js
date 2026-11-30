// parametres.js
const API_URL = "http://127.0.0.1:8000";

const btnRetour = document.getElementById("btnRetour");
const btnDeconnexion = document.getElementById("btnDeconnexion");
const btnChange = document.getElementById("btnmdpchang");
const btnAjoutProduit = document.getElementById("btnajout_produit");
const btnAjoutMenu = document.getElementById("btnajout_menu");

const formChgMdp = document.getElementById("changer_mdp");
const formProduit = document.getElementById("ajout_produit");
const formMenu = document.getElementById("ajout_menu");
const conteneurProduitsMenu = document.getElementById("liste_produits_menu");

document.addEventListener("DOMContentLoaded", initParametres);

async function initParametres() {
    const reponse = await fetch(`${API_URL}/auth/current`, {
        credentials: "include",
    });

    if (!reponse.ok) {
        window.location.href = "connexion.html";
        return;
    }

    const user = await reponse.json();
    if (user.is_admin) {
        btnAjoutProduit.hidden = false;
        btnAjoutMenu.hidden = false;
        await chargerProduitsPourMenu();
    }
}

async function chargerProduitsPourMenu() {
    const reponse = await fetch(`${API_URL}/product`);
    if (!reponse.ok) return;

    const produits = await reponse.json();
    conteneurProduitsMenu.innerHTML = "";
    for (const p of produits) {
        const label = document.createElement("label");
        label.style.display = "block";
        label.innerHTML = `<input type="checkbox" value="${p.id}"> ${p.name} (${p.price.toFixed(2)} €)`;
        conteneurProduitsMenu.appendChild(label);
    }
}

// Affichage des formulaires
btnChange.addEventListener("click", () => {
    formChgMdp.hidden = false;
    formProduit.hidden = true;
    formMenu.hidden = true;
});

btnAjoutProduit.addEventListener("click", () => {
    formProduit.hidden = false;
    formChgMdp.hidden = true;
    formMenu.hidden = true;
});

btnAjoutMenu.addEventListener("click", () => {
    formMenu.hidden = false;
    formChgMdp.hidden = true;
    formProduit.hidden = true;
});

// Changement de mot de passe -> PUT /auth/password
formChgMdp.addEventListener("submit", async (event) => {
    event.preventDefault();
    const oldPassword = document.getElementById("ancienMdp").value;
    const newPassword = document.getElementById("nouveauMdp").value;
    const confirmPassword = document.getElementById("confirmerMdp").value;

    if (newPassword !== confirmPassword) {
        alert("Les deux nouveaux mots de passe ne correspondent pas !");
        return;
    }

    const reponse = await fetch(`${API_URL}/auth/password`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
            old_password: oldPassword,
            new_password: newPassword,
        }),
    });

    const data = await reponse.json();
    if (!reponse.ok) {
        alert(data.detail || "Erreur lors du changement de mot de passe");
        return;
    }

    alert("Mot de passe mis à jour !");
    formChgMdp.reset();
    formChgMdp.hidden = true;
});

// Création d'un produit -> POST /product
formProduit.addEventListener("submit", async (event) => {
    event.preventDefault();
    const payload = {
        name: document.getElementById("nom_produit").value.trim(),
        price: parseFloat(document.getElementById("prix_produit").value),
        description: document.getElementById("description_produit").value.trim() || null,
        stock: parseInt(document.getElementById("nbr_produit").value, 10),
        is_available: parseInt(document.getElementById("nbr_produit").value, 10) > 0,
    };

    const reponse = await fetch(`${API_URL}/product`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
    });

    const data = await reponse.json();
    if (!reponse.ok) {
        alert(data.detail || "Erreur lors de la création du produit");
        return;
    }

    alert(`Produit "${data.name}" créé avec succès !`);
    formProduit.reset();
    formProduit.hidden = true;
    await chargerProduitsPourMenu();
});

// Création d'un menu -> POST /menu
formMenu.addEventListener("submit", async (event) => {
    event.preventDefault();
    const coches = conteneurProduitsMenu.querySelectorAll("input[type='checkbox']:checked");
    const productIds = Array.from(coches).map((cb) => parseInt(cb.value, 10));

    if (productIds.length === 0) {
        alert("Sélectionne au moins un produit pour le menu.");
        return;
    }

    const payload = {
        name: document.getElementById("nom_menu").value.trim(),
        price: parseFloat(document.getElementById("prix_menu").value),
        description: document.getElementById("description_menu").value.trim() || null,
        available_from: document.getElementById("debut_menu").value,
        available_to: document.getElementById("fin_menu").value,
        product_ids: productIds,
    };

    const reponse = await fetch(`${API_URL}/menu`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
    });

    const data = await reponse.json();
    if (!reponse.ok) {
        alert(data.detail || "Erreur lors de la création du menu");
        return;
    }

    alert(`Menu "${data.name}" créé avec succès !`);
    formMenu.reset();
    formMenu.hidden = true;
});

// Navigation et déconnexion -> POST /auth/logout
btnRetour.addEventListener("click", () => {
    window.location.href = "index.html";
});

btnDeconnexion.addEventListener("click", async () => {
    await fetch(`${API_URL}/auth/logout`, {
        method: "POST",
        credentials: "include",
    });
    localStorage.removeItem("utilisateurConnecte");
    window.location.href = "index.html";
});