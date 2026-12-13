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

## À compléter

- `links.photosBefore` et `links.photosWedding` dans `lib/content.ts` : liens Google Drive des albums.
  Tant qu’ils sont vides, le site affiche « Lien disponible prochainement ».

## Formulaire de réponse

Les réponses sont enregistrées dans Supabase.

1. Créer un projet Supabase, puis exécuter `supabase/schema.sql` dans l’éditeur SQL.
2. Définir les variables d’environnement (Vercel → Settings → Environment Variables) :
   - `SUPABASE_URL` : URL du projet (`https://xxxx.supabase.co`)
   - `SUPABASE_SERVICE_ROLE_KEY` : clé `service_role` (reste côté serveur)
   - `ADMIN_KEY` : mot de passe de la page des réponses
3. Consulter les réponses sur `/reponses` (totaux par moment, tableau, export CSV pour Excel).

Le formulaire est commun à tous les invités (un seul QR code) : chacun coche les moments
auxquels il est invité (cérémonie & cocktail / dîner / brunch), puis indique allergies et régimes.

## Développement

```bash
npm install
npm run dev
```
