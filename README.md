# Valentine & Thomas · 11 septembre 2027

Site du mariage (Next.js). Tout le contenu modifiable est dans **`lib/content.ts`** :
programme, adresse, hébergements, liens (liste de mariage, albums photo).

## Parcours du site

1. Accueil (couronne de roses, compte à rebours)
2. Mot d’accueil
3. 01 · Programme du week-end (samedi + brunch du dimanche)
4. 02 · Le lieu (adresse, Maps/Waze, se garer, venir)
5. 03 · Hébergements à pied (tableau filtrable, totaux calculés automatiquement)
6. 04 · Votre réponse (formulaire de réponse)
7. 05 · Liste de mariage & cagnotte
8. 06 · Photos (album « avant » + album partagé du week-end)

## Albums photo

Les deux albums sont des dossiers Google Drive partagés par lien (`links` dans `lib/content.ts`) :

- **Avant le mariage** : lecture seule, consultable sans compte Google.
- **Photos du week-end** : ouvert à l’ajout (un compte Google est nécessaire pour déposer des photos).
  Partager le dossier en « Éditeur » à toute personne disposant du lien, puis renseigner `photosWedding`.
  Toute personne qui a le lien peut aussi modifier le contenu : repasser le dossier en lecture seule après le mariage.

## Formulaire de réponse → Google Sheet

Les réponses arrivent directement dans un Google Sheet, une ligne par réponse.

1. Créer un Google Sheet (par exemple « Réponses mariage »).
2. Extensions → Apps Script : coller le contenu de `google-sheet/Code.gs` et remplacer `SECRET` par un mot de passe au hasard.
3. Déployer → Nouveau déploiement → Application Web. Exécuter en tant que : **Moi**. Qui a accès : **Tout le monde**.
   Autoriser l’accès quand Google le demande, puis copier l’URL qui se termine par `/exec`.
4. Variables d’environnement de l’hébergeur (Vercel → Settings → Environment Variables) :
   - `SHEET_WEBHOOK_URL` : l’URL `/exec`
   - `SHEET_SECRET` : le même mot de passe que `SECRET`
   - `ADMIN_KEY` : mot de passe de la page `/reponses` (facultatif, le Sheet suffit)
5. Partager le Sheet avec les mariés, comme n’importe quel fichier Google.

La page `/reponses` affiche les totaux par moment (cérémonie & cocktail / dîner / brunch) et un export CSV.

Le formulaire est commun à tous les invités (un seul QR code) : chacun coche les moments
auxquels il est invité, puis indique allergies et régimes.

## Développement

```bash
npm install
npm run dev
```

## Carte des parkings

La carte de la rubrique « Le lieu » est dessinée à partir d’OpenStreetMap (`lib/parking-map.ts`, généré).
Les parkings eux-mêmes (nom, places, position GPS) sont dans `lib/content.ts`.
Pour régénérer le fond de carte : télécharger `roads.json`, `nature.json` et `buildings.json` via l’API Overpass
sur la zone du village, puis `python3 scripts/build-parking-map.py <dossier-des-json> lib/parking-map.ts`.
