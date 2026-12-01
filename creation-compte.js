const API_URL = "http://127.0.0.1:8000";

const btnRetour = document.getElementById("btnRetour");
const divResultat = document.getElementById("divResultat");
const spanMotDePasse = document.getElementById("motDePasse");
const btnVersConnexion = document.getElementById("btnVersConnexion");
const btnCreation = document.getElementById("creation_button");
const usernameInput = document.getElementById("username");
const formulaire = document.getElementById("formulaire");

btnRetour.addEventListener("click", function () {
    window.location.href = "index.html";
});

btnCreation.addEventListener("click", createAccount);

async function createAccount() {
    const username = usernameInput.value.trim();
    if (username.length < 3) {
        alert("Le nom d'utilisateur doit contenir au moins 3 caractères.");
        return;
    }

    try {
        const reponse = await fetch(`${API_URL}/user`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username }),
        });

        const data = await reponse.json();

        if (!reponse.ok) {
            alert(data.detail || "Erreur lors de la création du compte");
            usernameInput.value = "";
            return;
        }

        spanMotDePasse.textContent = data.generated_password;
        formulaire.hidden = true;
        divResultat.hidden = false;
    } catch (erreur) {
        alert("Impossible de joindre le serveur API.");
    }
}

btnVersConnexion.addEventListener("click", function () {
    window.location.href = "connexion.html";
});