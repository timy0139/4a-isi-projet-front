# 4a-isi-projet-front
Front du tp 5 de ISI

Lien vers la DB : https://github.com/timy0139/4a-isi-projet-db

Lien vers le Backend : https://github.com/timy0139/4a-isi-projet-back

Documentation du Front de Pol-eat-ech

1/ vue d'ensemble du projet 

  Chaque page est un ensemble du trio HTML, CSS et JS.
  La navigation entre les page se fait avec window.location.href, et l'état de conexion est gardé dans le localstorage.

| Page | Fichiers | Rôle |
|---|---|---|
| Accueil | `index.html`, `index.js`, `index.css` | Bandeau de boutons, liste des menus et des produits |
| Connexion | `connexion.html`, `connexion.js`, `connexion.css` | Formulaire de login, appel à l'API |
| Création de compte | `creation-compte.html`, `creation-compte.js` | Saisie d'un username, affichage du mot de passe généré |
| Paramètres | `parametres.html`, `parametres.js` | Changement de mot de passe, ajout de produits et de menus (admin) |
| Commande | `commande.html`, `commande.js` | Page de commande (squelette, avec un bouton Retour) |

2/ Parcours utilisateur

  L'utilisateur arrive sur index.html, il voit les bouttons créer un compte et se connecter.

  Sur création de compte, il peut créer un compte a partir d'un nom d'utilisateur, un mot de passe générer aléatoirement sera données, et l'utilisateur sera redirigé vers une page de connexion.

  La page de connexion renvoie un username et un password à l'API, en cas de succès le nom d'utilisateur est stocké dans Localstorage (à améliorer pour + de sécurité), puis on redirige vers l'acceuil.

  Une fois connecté, le bouton paramètre permet en tant qu'utilisateur classique soit de se déconnecter, soit de changer son mot de passe.

  Si on se connecte avec un compte administrateur, alors on accès au interface pour modifier les produits/menus, en ajouter ...


3/ Communication avec la base de donnée via le BACK :


| Action | État | Endpoint |
|---|---|---|
| Connexion | Implémenté | `POST /auth/login` avec `{ username, password }` |
| Session courante | En commentaire | `GET /me` |
| Création de compte | En cours | à définir (renvoie le mot de passe généré) |
| Vérif. username existant | En cours | à définir |
| Changement de mot de passe | En cours | à définir |
| Création produit / menu | En cours | à définir |
| Liste menus / produits | En cours | à définir |


<img width="2362" height="957" alt="image" src="https://github.com/user-attachments/assets/18fe1b34-e328-425b-b954-4fab57ac3487" />
