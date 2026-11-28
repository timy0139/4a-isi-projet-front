const API_URL = "http://127.0.0.1:8000";

const btnRetour = document.getElementById("btnRetour");
const formulaire = document.getElementById("formConnexion");

btnRetour.addEventListener("click", function() {
    window.location.href = "index.html";
});


formulaire.addEventListener("submit", async function(event) {
    event.preventDefault(); // empêche le rechargement de la page

    const username = document.getElementById("username").value;
    const password = document.getElementById("mdp").value;

    const reponse = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "content-type": "application/json"},
        body: JSON.stringify({username, password}),
        });

    const data = await reponse.json();

    if (!reponse.ok){
        alert("nom d'utilisateur ou mot de passe incorrect")
        return;
    }

    //mémorisation des données pour la page suivante
    localStorage.setItem("utilisateurConnecte", username);
    window.location.href = "index.html";

});
