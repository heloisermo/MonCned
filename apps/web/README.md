# MonCned Web Prototype

A responsive React and Vite prototype for a parent-prepared, child-friendly reading companion. The interface is currently in French; this README documents the project in English for contributors.

## Requirements

- Node.js 20 or later
- npm

## Development

From this directory (`apps/web`), install dependencies and start the Vite development server:

```sh
npm install
npm run dev
```

Create and locally preview a production build with:

```sh
npm run build
npm run preview
```

## Current prototype flows

- Switch between parent and child profiles.
- As a parent, assign sample resources and selected weeks to one or more child profiles.
- As a child, view selected activities and open the associated reading screen.
- Search the small set of hard-coded sample references or browse the sample Module 3 activities.
- Adjust reading text size and view sample French-Russian vocabulary.

## Implementation status

This is a front-end demonstration. It does not have a backend or persistent storage. Selecting a file only displays its filename; the file is not read, uploaded, or indexed. Search does not scan documents. The full “Les Hiboux” text is not loaded, and audio playback, translations, and vocabulary saving are not connected. Profile language selection is represented in the interface, but all screens remain in French. Google Fonts currently load from the internet, so the prototype is not fully usable offline.

The planned offline direction is to package the web app as an installable Progressive Web App, cache its application shell, and save prepared materials and reading progress on the device. See the [project README](../../README.md) for the broader plan and device considerations.
