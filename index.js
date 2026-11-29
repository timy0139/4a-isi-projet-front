const API_URL = "http;//127.0.0.1:8000";
let currentUser = null;


const btnCreaCompte = document.getElementById("btnCreaCompte");
const btnConnexion = document.getElementById("btnConnexion");
const btnParametres = document.getElementById("btnParametres");
const btnCommander = document.getElementById("btnCommander");

// Vérification de la connexion au chargement de la page
const utilisateur = localStorage.getItem("utilisateurConnecte");

/*
document.addEventListener("DOMContentLoaded",init)


async function init() {
    currentUser = await fetchCurrentUser();
    afficherSelonConnexion(currentUser !== null);
}

async function estConnecte() {
    try {
        const reponse = await fetch("/me", { credentials: "include" });
        return reponse.ok; // 200 = connecté, 401 = non connecté
    } catch (e) {
        return false; // serveur injoignable : on considère l'utilisateur déconnecté
    }
   return true
}
*/


if (true) {
    // Utilisateur connecté : on masque connexion/inscription et on affiche les actions
    btnCreaCompte.hidden = true;
    btnConnexion.hidden = true;
    btnParametres.hidden = false;
    btnCommander.hidden = false;
} else {
    // Utilisateur non connecté : état par défaut
    btnCreaCompte.hidden = false;
    btnConnexion.hidden = false;
    btnParametres.hidden = true;
    btnCommander.hidden = true;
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
    
}

