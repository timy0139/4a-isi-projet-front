# 4a-isi-projet-front
Front du tp 5 de ISI

Documentation du Front de Pol-eat-ech

1/ vue d'ensemble du projet 

  Chaque page est un ensemble du trio HTML, CSS et JS.
  La navigation entre les page se fait avec window.location.href, et l'état de conexion est gardé dans le localstorage.

flowchart TD
    index["<b>Accueil</b><br/>index.html / .js / .css<br/>Bandeau, liste des menus et produits"]
    connexion["<b>Connexion</b><br/>connexion.html / .js / .css<br/>Formulaire de login, appel à l'API"]
    creation["<b>Création de compte</b><br/>creation-compte.html / .js<br/>Username, mot de passe généré"]
    parametres["<b>Paramètres</b><br/>parametres.html / .js<br/>Mot de passe, produits, menus (admin)"]
    commande["<b>Commande</b><br/>commande.html / .js<br/>Squelette avec bouton Retour"]

    index -->|Se connecter| connexion
    index -->|Créer un compte| creation
    index -->|Paramètres| parametres
    index -->|Commander| commande
    creation -->|Se connecter| connexion
    connexion -->|Succès ou Retour| index
    creation -->|Retour| index
    parametres -->|Retour ou Se déconnecter| index
    commande -->|Retour| index

2/ Parcours utilisateur

  L'utilisateur arrive sur index.html, il voit les bouttons créer un compte et se connecter.

  Sur création de compte, il peut créer un compte a partir d'un nom d'utilisateur, un mot de passe générer aléatoirement sera données, et l'utilisateur sera redirigé vers une page de connexion.

  La page de connexion renvoie un username et un password à l'API, en cas de succès le nom d'utilisateur est stocké dans Localstorage (à améliorer pour + de sécurité), puis on redirige vers l'acceuil.

  Une fois connecté, le bouton paramètre permet en tant qu'utilisateur classique soit de se déconnecter, soit de changer son mot de passe.

  Si on se connecte avec un compte administrateur, alors on accès au interface pour modifier les produits/menus, en ajouter ...


