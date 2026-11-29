
const btnRetour = document.getElementById("btnRetour");
const btnDeconnexion = document.getElementById("btnDeconnexion");
const btn_change = document.getElementById("btnmdpchang")
const btn_ajout_produit = document.getElementById("btnajout_produit")
const btn_ajout_menu = document.getElementById("btnajout_menu")


if(estadmin){
    btn_ajout_menu.hidden = false
    btn_ajout_produit.hidden = false
}

async function estadmin() {


    //vérif si adlin ou non via api

    return true 

    
    
}

btnRetour.addEventListener("click", function() {
    window.location.href = "index.html";
});

btnDeconnexion.addEventListener("click", function() {
    localStorage.removeItem("utilisateurConnecte");
    window.location.href = "index.html";
});
