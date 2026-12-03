# MonCned

MonCned is a local-first reading companion concept for families using CNED learning materials. A parent prepares reading resources and associates them with a child’s activities; the child then sees a simple, focused reading space. The long-term goal is to make core study features available without an internet connection.

## Project status

The repository currently contains a responsive web prototype for desktop and tablet. It demonstrates the parent and child workflows using sample data. It is not yet an offline-ready application: selected files are not imported or analyzed, search only covers a few hard-coded examples, reading progress and profiles are not saved, and audio controls are not connected.

## Prototype features

- Parent and child profiles, with profile switching.
- Per-child sharing controls for learning resources.
- A sample Module 3 workflow that links an activity reference such as “Les Hiboux” to a reading view.
- Child-facing activity and library screens based on the parent’s selections.
- A responsive layout intended for desktop and Android tablets.

## Run the web prototype

Prerequisites: Node.js 20 or later and npm.

```sh
cd apps/web
npm install
npm run dev
```

Create a production build with:

```sh
npm run build
```

See [`apps/web/README.md`](apps/web/README.md) for more details about the prototype and its current limitations.

## Offline access: planned approach

The first practical target is an installable Progressive Web App (PWA). On a Mac or Android tablet, the user would open the app once while online and install it from the browser. A service worker would cache the application shell, while the app would store imported documents, extracted text, profile settings, and reading progress on the device. Once a parent has prepared a reading pack, the child could open those cached materials without Wi-Fi.

For Android, the PWA can be added to the home screen and run in its own window. A native Android wrapper, such as a Trusted Web Activity, could be considered later if access to device features or distribution through an app store becomes useful. For macOS, the same PWA can be installed from a supported browser; a separate desktop app is not needed for the initial offline goal.

Offline behavior still needs to be implemented and tested. In particular, the app must avoid requiring Google Fonts or other network resources, store documents locally, handle storage limits, and confirm that prepared content opens after the device is restarted with Wi-Fi disabled. Documents should remain on the family’s device by default; synchronization or cloud services can be optional future features.

## Repository layout

- `apps/web/` — responsive React and Vite prototype.
- `apps/api/` — planned local API and document-processing service.
- `packages/shared/` — planned shared types and contracts.
- `docs/` — project structure and implementation roadmap.
- `data/samples/` — local sample documents; files in this directory are ignored by Git.
- `benchmarks/` — planned authorized datasets and evaluation results.

## Privacy and content

Do not commit protected CNED materials, children’s personal information, generated files, or large model files. The `.gitignore` excludes the private requirements document and local sample materials. See [`docs/STRUCTURE.md`](docs/STRUCTURE.md) and [`docs/ROADMAP.md`](docs/ROADMAP.md).
