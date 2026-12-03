# MonCned

Compagnon de lecture scolaire français-russe, conçu pour fonctionner hors ligne.

## État du projet

Le cahier des charges et les décisions d'architecture sont en préparation. Aucun code applicatif n'a encore été ajouté.

## Structure

- `docs/` — cahier des charges, décisions d'architecture et documentation produit.
- `apps/web/` — future interface de lecture et bibliothèque.
- `apps/api/` — futur service local pour documents, recherche et modèles.
- `packages/shared/` — futurs contrats et types partagés.
- `data/samples/` — petits documents de démonstration non sensibles.
- `benchmarks/datasets/` — corpus de benchmark autorisés.
- `benchmarks/results/` — résultats des évaluations locales.
- `scripts/` — scripts de développement et de maintenance.

## Principes

- Fonctionnalités essentielles disponibles sans Internet.
- Documents et traitements stockés localement.
- Services cloud facultatifs, jamais requis pour lire hors ligne.
- Pas d'envoi de documents scolaires vers un service externe sans autorisation.
- Architecture et modèles à valider avant l'implémentation.

Voir `docs/CAHIER_DES_CHARGES.md` et `docs/ROADMAP.md`.
