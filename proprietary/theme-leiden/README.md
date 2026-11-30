# Leiden Theme

Design tokens for the Leiden municipality theme.

## Sources

This theme contains the complete [Leiden set from the Conduction theme repository](https://github.com/ConductionNL/conduction-theme/tree/d1107833d3e97a03f5ccf62a5fd7d31cb945d0af/municipalities/leiden-design-tokens) (`main`, commit `d110783`), so it can replace `@nl-design-system-unstable/leiden-design-tokens`. It outputs the same CSS variables with the same values (`--leiden-*`, `--utrecht-*`, `--conduction-*`, `--denhaag-*` and `--open-catalogi-*`), apart from the contrast corrections listed below. The selector is `.theme-leiden`, not `.leiden-theme`.

The Conduction tokens are in folders per vendor, as in the Conduction repository:

| Folder                          | Contents                                                                                         |
| ------------------------------- | ------------------------------------------------------------------------------------------------ |
| `src/brand/conduction/`         | the Conduction brand tokens (`leiden.*`): colours, font sizes, sizes and fonts                   |
| `src/common/utrecht/`           | shared Utrecht tokens: action and space                                                          |
| `src/components/utrecht/`       | Utrecht components                                                                               |
| `src/components/conduction/`    | Conduction components                                                                            |
| `src/components/denhaag/`       | the Den Haag components of this design system, including the process steps of the Conduction set |
| `src/components/open-catalogi/` | Open Catalogi components                                                                         |

The tokens of this design system are layered on top of it. Only the brand layer refers to the Conduction set:

```text
leiden.*           Conduction brand tokens (src/brand/conduction/)
  ↓
owc.*, basis.*     brand and basis layer (src/brand/, src/basis/)
  ↓
nl.*, denhaag.*    the components of this design system (src/components/nl/, src/components/denhaag/)
```

The components refer to `owc.*` and `basis.*`, never to the Conduction component tokens (`utrecht.*`, `conduction.*`). Where no brand or basis token exists, such as the padding of a card, they have their own value, equal to the Conduction value. The alert colours come from `basis.color.info`, `negative`, `positive` and `warning`, which refer to the alert colours of the Conduction brand tokens. The text colour (`basis.color.default.color-document`) is the dark blue `#0d1921` and the danger colour (`owc.color.danger`) the red `#d62410` of the Conduction set.

The primary colour is the red `#d62410` of the Conduction set, which also colours links. Earlier versions of this theme used the blue `#035989` of the links on the website.

The Conduction set loads Open Sans from Google Fonts. This theme loads the same weights (400, 600 and 700, each also in italic) from `@fontsource/open-sans`.

### From the website

The website [gemeente.leiden.nl](https://gemeente.leiden.nl/) (theme stylesheet `theme-fusion/assets/dist/build/frontend.css`, measured on 26 November 2026) is the source for the buttons of this design system. The Conduction buttons (`utrecht.button.*`, with a `#b81f0e` hover) stay as they are.

| Token                             | Value                                             | Used on gemeente.leiden.nl for |
| --------------------------------- | ------------------------------------------------- | ------------------------------ |
| `owc.button.*`                    | radius 5px, padding 0.8em 1.2em, 1rem, weight 700 | buttons                        |
| `denhaag.button.primary-action.*` | `#d62410`, hover `#a91c09`                        | the primary (red) button       |
| `nl.button.*`                     | `#d62410`, hover, active and focus `#a91c09`      | the primary (red) button       |

### Contrast corrections

These Conduction tokens do not meet WCAG 2.2 AA. The theme uses the nearest colour that does. In the Conduction files the corrected token has a description with the Conduction value; the step marker colours are in the process steps of this design system, which use the alert colours of `basis.color.positive` and `basis.color.warning`.

| Token                                                 | Conduction | Theme     | Reason                                             |
| ----------------------------------------------------- | ---------- | --------- | -------------------------------------------------- |
| `utrecht.focus.outline-color`                         | `#ffffff`  | `#0d1921` | invisible on the white page (1:1), now 17.8:1      |
| `conduction.primary.top-nav.hover.color`              | `#035688`  | `#dce4ec` | 2.3:1 on the dark navigation `#0d1921`, now 13.9:1 |
| `utrecht.calendar.table.days-item-day.is-today.color` | `#d62410`  | `#b81f0e` | 4.4:1 on `#fde9e7`, now 5.6:1                      |
| `denhaag.step-marker.checked.color`                   | `#28a745`  | `#155724` | 2.5:1 on `#d4edda`, now 7.0:1                      |
| `denhaag.step-marker.warning.color`                   | `#ffc107`  | `#856404` | 1.5:1 on `#fff3cd`, now 5.0:1                      |

The focus outline of this design system (`basis.focus.outline-color`) is also `#0d1921`, dotted with a 3px offset, as in the Conduction set. Disabled states are exempt from the contrast requirement and stay as they are.

### Deliberate differences in the tokens of this design system

- Headings 1 to 3 (`nl.heading.*`) use the Conduction sizes from a viewport of 1440px and scale down on small screens, so long words fit on a phone, but never below the size of the next heading. Headings 4 and 5 keep the Conduction sizes (1.125rem and 0.875rem).
- Headings 4 and 5 use weight 600 instead of the Conduction 400 and 100, so they stand out from body text (weight 400); heading 4 has the same size as body text. The Conduction set has no heading 6, so heading 6 takes the values of heading 5.
- Body text (`owc.typography.*`) has a line height of 1.5 instead of the 1.5em of the Conduction paragraph, so the line height scales with the font size of nested text.
- The case card (`denhaag.case-card.*`) keeps its folder shape and its tinted background; it takes over the radius, the padding and the dark text colour of the grey Conduction card.

## Installation

```bash
pnpm add @openwebconcept/theme-leiden
```

## Usage

### CSS

```css
@import '@openwebconcept/theme-leiden/dist/index.css';
```

### SCSS

```scss
@import '@openwebconcept/theme-leiden/dist/variables';
```

### JavaScript

```js
import tokens from '@openwebconcept/theme-leiden';
```

## Building

```bash
pnpm run build
```

## Development

```bash
pnpm run watch
```
