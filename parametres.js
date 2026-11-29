
const btnRetour = document.getElementById("btnRetour");
const btnDeconnexion = document.getElementById("btnDeconnexion");
const btn_change = document.getElementById("btnmdpchang")
const btn_ajout_produit = document.getElementById("btnajout_produit")
const btn_ajout_menu = document.getElementById("btnajout_menu")

const form_chgmdp = document.getElementById("changer_mdp")

const btn_valider = document.getElementById("submit")

btn_valider.addEventListener("click", changer_mdp)


if(estadmin){
    btn_ajout_menu.hidden = false
    btn_ajout_produit.hidden = false
}

async function estadmin() {


    //vérif si adlin ou non via api

    return true 

    
    
}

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

})

btnRetour.addEventListener("click", function() {
    window.location.href = "index.html";
});

btnDeconnexion.addEventListener("click", function() {
    localStorage.removeItem("utilisateurConnecte");
    window.location.href = "index.html";
});
