
const btnRetour = document.getElementById("btnRetour");
const btnDeconnexion = document.getElementById("btnDeconnexion");
const btn_change = document.getElementById("btnmdpchang")
const btn_ajout_produit = document.getElementById("btnajout_produit")
const btn_ajout_menu = document.getElementById("btnajout_menu")

const form_chgmdp = document.getElementById("changer_mdp")

const btn_valider = document.getElementById("submit")
const form_produit = document.getElementById("ajout_produit")
const valider_ajout_produit = document.getElementById("ajouter_produit")

const form_menu = document.getElementById("ajout_menu")
const valider_ajout_menu = document.getElementById("ajouter_menu")
const conteneur_produits_menu = document.getElementById("liste_produits_menu")

btn_valider.addEventListener("click", changer_mdp)

valider_ajout_produit.addEventListener("click",addproduct)

valider_ajout_menu.addEventListener("click", addmenu);


    
if(estadmin()){
    btn_ajout_menu.hidden = false
    btn_ajout_produit.hidden = false
}


async function estadmin() {


    //vérif si adlin ou non via api

    return true 
    
}


// mot de passe
async function changer_mdp(){
    
    const ancienMdp = document.getElementById("ancienMdp").value
    const nouveauMdp = document.getElementById("nouveauMdp").value
    const confirmerMdp = document.getElementById("confirmerMdp").value

    if (nouveauMdp == ancienMdp){
        alert("ne pas remplacer le mod de passe par lui mème IDIOT !")
        return
    }
    if (nouveauMdp != confirmerMdp){
        alert("Rensigner deux fois le mème mot de passe!")
        return
    }

    if (ancienMdp == await getmdp()){

        const response = await modifmdp(nouveauMdp)
        
        return 

    }else {
        alert ("mauvais mot de passe !")
        return
    }
}

async function modifmdp(newmdp) {

    
}

async function getmdp(){

    //appel ver API ou remplacer par une comparaison dans le back pour + de sécu
    return "mdp"
}



btn_change.addEventListener("click",function(){
    form_chgmdp.hidden = false
    form_produit.hidden = true
    form_menu.hidden = true

})

//ajout de produit

async function addproduct(){
    
    const nom = document.getElementById("nom_produit").value.trim()
    const prix = parseFloat(document.getElementById("prix_produit").value)
    const description = document.getElementById("description_produit").value.trim()
    const quantite = parseInt(document.getElementById("nbr_produit").value, 10)

    if (prix <0 || quantite <0){
        alert("prix ou quantité invalide!")
        return
    }

    const nouveauProduit = {
        nom: nom,
        prix: prix,
        description: description,
        quantite: quantite
    }

    const response = await creerProduit(nouveauProduit)

    alert("Produit créer avec succès!")

}

async function creerProduit(nouveauProduit) {

    //requete API pour création du produit
    
}



btn_ajout_produit.addEventListener("click",function(){
    form_produit.hidden = false
    form_chgmdp.hidden = true
    form_menu.hidden = true
})

//ajout de menu


btn_ajout_menu.addEventListener("click",function(){
    form_menu.hidden = false
    form_chgmdp = true
    form_produit = true
})

async function addmenu(){


}



//retour sur index

btnRetour.addEventListener("click", function() {
    window.location.href = "index.html";
});

btnDeconnexion.addEventListener("click", function() {
    localStorage.removeItem("utilisateurConnecte");
    window.location.href = "index.html";
});
