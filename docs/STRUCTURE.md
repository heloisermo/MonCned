# Structure du dépôt

Le dépôt est organisé en espaces applicatifs (`apps`), composants partagés (`packages`), documentation, scripts et données de benchmark. Les dossiers sont des points de départ : les choix techniques restent à valider dans la phase de faisabilité.

## Applications

- `apps/web/` : interface utilisateur (lecteur, bibliothèque, espace parent).
- `apps/api/` : backend local et orchestration des traitements.
- `packages/shared/` : types et contrats partagés entre applications.

## Données et évaluations

- `data/samples/` : exemples fictifs ou libres de droits uniquement.
- `benchmarks/datasets/` : textes de test et corpus dont l'utilisation est autorisée.
- `benchmarks/results/` : mesures et résultats de benchmark.

Ne pas ajouter de documents CNED protégés, de données personnelles d'enfants, de modèles volumineux ou de fichiers générés à l'historique Git sans vérifier les droits et le besoin. Les documents de la famille restent dans un stockage local dédié à l'application.
