# Pune Destinations – Universal Editor Capstone
One-page static travel site (`/destinations`) for Pune & the Sahyadris, built with AEM Edge Delivery Services and Universal Editor.

## Block inventory and content map
| Block | Authorable fields (cell order) |
|---|---|
| header / nav | `/nav` fragment: brand link (`/`), links (`#destinations`, `#stories`, `#planning`), CTA button |
| hero | image, image alt, eyebrow, title (H1), description, primary CTA, secondary CTA |
| columns | image, heading, body, CTA; "Image Position" (left/right); stacks on mobile |
| cards | per card: image + alt, eyebrow, title, description, link; region heading is a Title above the block |
| footer | `/footer` fragment: brand statement, link groups, social/legal links, copyright |

Sections allow only text, image, button, title, hero, cards, columns (`models/_section.json`).

Page map: Header, Hero, Intro columns, Region 1 cards (Pune City & Heritage), Region 2 cards (Around Pune & Sahyadris), Planning callout, Footer.

Local draft: `npx -y @adobe/aem-cli up --no-open --html-folder drafts` then open `/destinations`.

Known limitations: images must be authored in the DAM (draft has empty image cells); `xwalk/max-cells` is a warning because hero/cards expose one cell per field.

QA checklist: one H1; alt text; mobile nav toggle with keyboard and `aria-expanded`; visible focus; 600/900/1200px layouts; one edit per block in UE; `npm run lint` passes.


## Environments
- Preview: https://main--ue-capstone--yogeshwar-adb.aem.page/
- Live: https://main--ue-capstone--yogeshwar-adb.aem.live/

## Documentation

Before using the aem-boilerplate, we recommend you to go through the documentation on [www.aem.live](https://www.aem.live/docs/), more specifically:
1. [AEM Authoring](https://www.aem.live/docs/aem-authoring)
2. [Universal Editor Tutorial](https://www.aem.live/developer/ue-tutorial)
3. [Component Model Definitions](https://www.aem.live/developer/component-model-definitions)
4. [Authoring Path Mapping](https://www.aem.live/developer/authoring-path-mapping)

## Prerequisites

- nodejs 20 or newer
- AEM Cloud Service release 2026.4 or newer

## Installation

```sh
npm i
```

## Linting

```sh
npm run lint
```
