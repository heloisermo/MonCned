# Repository Structure

The repository separates applications, shared packages, documentation, scripts, and evaluation data. Some directories are planned scaffolding; their implementation choices remain subject to feasibility work.

## Applications

- `apps/web/` — user interface for the reader, library, and parent workspace.
- `apps/api/` — planned local backend and document-processing orchestration.
- `packages/shared/` — planned types and contracts shared across applications.

## Data and evaluation

- `data/samples/` — local sample files only; do not commit protected learning materials.
- `benchmarks/datasets/` — test texts and datasets whose use is authorized.
- `benchmarks/results/` — local evaluation measurements and results.

Do not add protected CNED documents, children’s personal information, large model files, or generated artifacts to Git without checking rights and necessity. Family documents should remain in application-managed local storage by default.
