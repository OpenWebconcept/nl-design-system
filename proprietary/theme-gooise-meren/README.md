# Gooise Meren Theme

Design tokens for the Gooise Meren municipality theme.

## Sources

This theme contains the complete [Gooise Meren set from the Conduction theme repository](https://github.com/ConductionNL/conduction-theme/tree/d1107833d3e97a03f5ccf62a5fd7d31cb945d0af/municipalities/gooise-meren-design-tokens) (`main`, commit `d110783`), so it can replace `@nl-design-system-unstable/gooise-meren-design-tokens`. It outputs the same CSS variables with the same values (`--gooise-meren-*`, `--utrecht-*`, `--conduction-*`, `--denhaag-*` and `--open-catalogi-*`), apart from the contrast corrections listed below. The selector is `.theme-gooise-meren`, not `.gooise-meren-theme`.

The Conduction tokens are in folders per vendor, as in the Conduction repository:

| Folder                          | Contents                                                                                         |
| ------------------------------- | ------------------------------------------------------------------------------------------------ |
| `src/brand/conduction/`         | the Conduction brand tokens (`gooise-meren.*`): colours, font sizes, sizes and fonts             |
| `src/common/utrecht/`           | shared Utrecht tokens: action and space                                                          |
| `src/components/utrecht/`       | Utrecht components                                                                               |
| `src/components/conduction/`    | Conduction components                                                                            |
| `src/components/denhaag/`       | the Den Haag components of this design system, including the process steps of the Conduction set |
| `src/components/open-catalogi/` | Open Catalogi components                                                                         |

The tokens of this design system are layered on top of it. Only the brand layer refers to the Conduction set:

```text
gooise-meren.*     Conduction brand tokens (src/brand/conduction/)
  ↓
owc.*, basis.*     brand and basis layer (src/brand/, src/basis/)
  ↓
nl.*, denhaag.*    the components of this design system (src/components/nl/, src/components/denhaag/)
```

The components refer to `owc.*` and `basis.*`, never to the Conduction component tokens (`utrecht.*`, `conduction.*`). Where no brand or basis token exists, such as the padding of a card, they have their own value, equal to the Conduction value. The alert colours come from `basis.color.negative`, `positive` and `warning`, which refer to the alert colours of the Conduction brand tokens.

The Conduction set loads the font Rehn from its own font files. Rehn is a commercial font and is not included in this theme. Without it, the text falls back to Calibri, Corbel or Arial. A site that has a licence for Rehn has to load the font itself, with the family name `Rehn`.

### From the website

The website [gooisemeren.nl](https://www.gooisemeren.nl/) (theme stylesheet `_assets/vite/assets/Main-*.css`, measured on 26 November 2026) is the source for the buttons and the focus outline of this design system. The Conduction buttons (`utrecht.button.*`, with a beige default button `#887439`) stay as they are.

| Token                             | Value                                               | Used on gooisemeren.nl for             |
| --------------------------------- | --------------------------------------------------- | -------------------------------------- |
| `owc.button.*`                    | no radius, padding 0.5em 1em, 1.3125rem, weight 700 | buttons                                |
| `denhaag.button.primary-action.*` | hover `#441d42`                                     | the hover colour of buttons and links  |
| `nl.button.*`                     | hover, active and focus `#441d42`                   | the hover colour of buttons and links  |
| `basis.focus.outline-color`       | `#441d42`                                           | the focus outline of links and buttons |

The Conduction set has the same dashed focus outline, but no colour for it.

### Contrast corrections

These Conduction tokens do not meet WCAG 2.2 AA. The theme uses the nearest colour that does. The step marker colours are in the process steps of this design system, which use the alert colours of `basis.color.positive` and `basis.color.warning`.

| Token                               | Conduction | Theme     | Reason                        |
| ----------------------------------- | ---------- | --------- | ----------------------------- |
| `denhaag.step-marker.checked.color` | `#28a745`  | `#155724` | 2.5:1 on `#d4edda`, now 7.0:1 |
| `denhaag.step-marker.warning.color` | `#ffc107`  | `#856404` | 1.5:1 on `#fff3cd`, now 5.0:1 |

Disabled states are exempt from the contrast requirement and stay as they are.

### Deliberate differences in the tokens of this design system

- The info alert of the Conduction set has white text on a dark petrol background (`#007e92`). The Den Haag alert colours only its title and paragraphs, so other text in it stays black, which has a contrast of 4.4:1 on that background. The components of this design system therefore keep the light info colours of `@openwebconcept/design-tokens` (`basis.color.info`), also for the current step of the process steps. The Conduction alert (`utrecht.alert.*`) keeps the petrol background.
- Headings 1 to 3 (`nl.heading.*`) use the Conduction sizes from a viewport of 1440px and scale down on small screens, so long words fit on a phone, but never below the size of the next heading. Headings 4 and 5 keep the Conduction sizes (1.25rem and 1.125rem).
- Heading 5 uses weight 700 instead of the Conduction 100, so it stands out from body text of the same size (weight 400). Rehn and its fallbacks have no weight 500, so 700 is the next step. The Conduction set has no heading 6, so heading 6 takes the values of heading 5.
- Body text (`owc.typography.*`) has a line height of 1.5 instead of the 1.5em of the Conduction paragraph, so the line height scales with the font size of nested text.
- The case card (`denhaag.case-card.*`) keeps its folder shape and its tinted background, so its text stays dark; the Conduction card has white text on purple. It takes over the radius and the padding of the Conduction card.

## Installation

```bash
pnpm add @openwebconcept/theme-gooise-meren
```

## Usage

### CSS

```css
@import '@openwebconcept/theme-gooise-meren/dist/index.css';
```

### SCSS

```scss
@import '@openwebconcept/theme-gooise-meren/dist/variables';
```

### JavaScript

```js
import tokens from '@openwebconcept/theme-gooise-meren';
```

## Building

```bash
pnpm run build
```

## Development

```bash
pnpm run watch
```
