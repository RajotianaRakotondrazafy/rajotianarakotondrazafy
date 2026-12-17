# Captures des projets

Un dossier par projet, nommé d'après le `slug` du projet dans `src/data/profile.ts` :

| Dossier          | Projet                                  |
| ---------------- | --------------------------------------- |
| `mgp-extranet/`  | MGP-Extranet : migration vers Symfony   |
| `prisme/`        | PRISME et module Chantier               |
| `mutuelle/`      | ERP d'une mutuelle de prévoyance        |
| `appels-offres/` | Gestion des appels d'offres             |
| `messagerie/`    | Messagerie instantanée                  |
| `facturier/`     | Facturier : factures et devis           |

## Ajouter une capture

1. Déposez l'image dans le dossier du projet, par exemple `prisme/rapport-visite.png`
   (formats : PNG, JPG, WebP, AVIF ; idéalement 1600 px de large au maximum).
2. Déclarez-la dans `src/data/profile.ts`, dans le projet concerné :

   ```ts
   screenshots: [
     { file: 'rapport-visite.png', alt: 'Rapport de visite généré en PDF' },
   ],
   ```

La galerie s'affiche sous le titre et le résumé du projet, avant le détail des contributions : la première capture en grand, sur toute la largeur, et les suivantes en vignettes. Un clic ouvre l'image en plein écran.

Avant de publier une capture d'un projet client, masquez les données réelles (noms, adresses, montants).
