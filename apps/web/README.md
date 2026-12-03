# Prototype web MonCned

Interface responsive de démonstration, pensée pour ordinateur et tablette. Les données d’exemple montrent le parcours de préparation du parent et les activités associées visibles dans chaque profil enfant.

## Démarrer en développement

Prérequis : Node.js 20 ou version ultérieure et npm.

Depuis ce dossier (`apps/web`) :

```sh
npm install
npm run dev
```

Vite affiche l'adresse locale à ouvrir dans le navigateur. Pour créer le bundle de production :

```sh
npm run build
```

## Écrans du prototype

- Accueil et activités enfant associés aux sélections du parent.
- Bibliothèque présentant les ressources partagées et des textes d’exemple.
- Espace parent pour choisir des ressources, des semaines et les profils enfants concernés.
- Recherche d’exemple par titre ou consigne et navigation depuis une activité du cahier.
- Réglages de profils familiaux et langue du profil parent.
- Lecteur de démonstration et carnet de vocabulaire français-russe.

## Limites de la démonstration

Les choix ne sont pas enregistrés après fermeture ou rechargement. Un fichier sélectionné n’est ni importé ni analysé : son nom est affiché à titre d’exemple. La recherche ne parcourt pas les PDF, le texte complet du poème « Les Hiboux » n’est pas chargé et les commandes audio sont désactivées. Les polices sont chargées depuis Google Fonts, donc la maquette ne fonctionne pas entièrement hors ligne.
