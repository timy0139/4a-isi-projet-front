const API_URL = "http://127.0.0.1:8000";
let currentUser = null;

const btnCreaCompte = document.getElementById("btnCreaCompte");
const btnConnexion = document.getElementById("btnConnexion");
const btnParametres = document.getElementById("btnParametres");
const btnCommander = document.getElementById("btnCommander");
const listeMenus = document.getElementById("listeMenus");
const listeProduits = document.getElementById("listeProduits");
// Vérification de la connexion au chargement de la page
const utilisateur = localStorage.getItem("utilisateurConnecte");


document.addEventListener("DOMContentLoaded",init)


async function init() {
    currentUser = await fetchCurrentUser();
    afficherSelonConnexion(currentUser !== null);
    await remplirListes();
}

async function fetchCurrentUser() {
    try {
        const reponse = await fetch(`${API_URL}/auth/current`, {
            credentials: "include",
        });
        if (!reponse.ok) {
            return null;
        }
        return await reponse.json();
    } catch (erreur) {
        return null;
    }
}

function afficherSelonConnexion(estConnecte) {
    btnCreaCompte.hidden = estConnecte;
    btnConnexion.hidden = estConnecte;
    btnParametres.hidden = !estConnecte;
    btnCommander.hidden = !estConnecte;
}



btnCreaCompte.addEventListener("click", function() {
        window.location.href = "creation-compte.html";
});

btnConnexion.addEventListener("click", function() {
    window.location.href = "connexion.html";
});

btnParametres.addEventListener("click", function() {
    window.location.href = "parametres.html";
});

btnCommander.addEventListener("click", function() {
    window.location.href = "commande.html";
});

async function remplirListes() {
    try {
        const [repMenus, repProduits] = await Promise.all([
            fetch(`${API_URL}/menu`),
            fetch(`${API_URL}/product`),
        ]);

        if (repMenus.ok) {
            const menus = await repMenus.json();
            listeMenus.innerHTML = "";
            for (const menu of menus) {
                const li = document.createElement("li");
                const nomsProduits = menu.products.map((p) => p.name).join(", ");
                li.textContent = `${menu.name} - ${menu.price.toFixed(2)} € (${nomsProduits}) [du ${menu.available_from} au ${menu.available_to}]`;
                listeMenus.appendChild(li);
            }
        }

        if (repProduits.ok) {
            const produits = await repProduits.json();
            listeProduits.innerHTML = "";
            for (const produit of produits) {
                const li = document.createElement("li");
                const dispo = produit.is_available && produit.stock > 0
                    ? `En stock (${produit.stock})`
                    : "Indisponible";
                li.textContent = `${produit.name} - ${produit.price.toFixed(2)} € — ${dispo}`;
                listeProduits.appendChild(li);
            }
        }
    } catch (erreur) {
        console.error("Erreur lors du chargement du catalogue :", erreur);
    }
}

