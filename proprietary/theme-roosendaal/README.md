# Roosendaal Theme

Design tokens for the Roosendaal municipality theme.

## Sources

This theme contains the complete [Roosendaal set from the Conduction theme repository](https://github.com/ConductionNL/conduction-theme/tree/d1107833d3e97a03f5ccf62a5fd7d31cb945d0af/municipalities/roosendaal-design-tokens) (`ConductionNL/conduction-theme`, `main`, commit `d110783`). It outputs the same CSS variables with the same values (`--roosendaal-*`, `--utrecht-*`, `--conduction-*`, `--denhaag-*` and `--open-catalogi-*`), apart from the contrast corrections listed below. The selector is `.theme-roosendaal`, not `.roosendaal-theme`.

The Conduction tokens are in folders per vendor, as in the Conduction repository:

| Folder                          | Contents                                                                                         |
| ------------------------------- | ------------------------------------------------------------------------------------------------ |
| `src/brand/conduction/`         | the Conduction brand tokens (`roosendaal.*`): colours, font sizes, sizes and fonts               |
| `src/common/utrecht/`           | shared Utrecht tokens: action and space                                                          |
| `src/components/utrecht/`       | Utrecht components                                                                               |
| `src/components/conduction/`    | Conduction components                                                                            |
| `src/components/denhaag/`       | the Den Haag components of this design system, including the process steps of the Conduction set |
| `src/components/open-catalogi/` | Open Catalogi components                                                                         |

The tokens of this design system are layered on top of it. Only the brand layer refers to the Conduction set:

```text
roosendaal.*       Conduction brand tokens (src/brand/conduction/)
  ↓
owc.*, basis.*     brand and basis layer (src/brand/, src/basis/)
  ↓
nl.*, denhaag.*    the components of this design system (src/components/nl/, src/components/denhaag/)
```

The components refer to `owc.*` and `basis.*`, never to the Conduction component tokens (`utrecht.*`, `conduction.*`). Where no brand or basis token exists, such as the padding of a card, they have their own value, equal to the Conduction value. The alert colours come from `basis.color.info`, `negative`, `positive` and `warning`, which refer to the alert colours of the Conduction brand tokens, and the text colour (`basis.color.default.color-document`) is the `#080808` of the Conduction set.

For Roosendaal the website differs most from the Conduction set: the Conduction set uses the green `#238527`, Source Sans for body text and MuseoSans for headings, the website the darker green `#046a38` and museo-sans for all text. The website is most likely the current house style, so the brand layer of this design system follows the website. The Conduction tokens themselves (`roosendaal.*`, `utrecht.*`, `conduction.*`) stay as they are.

### From the website

The website [roosendaal.nl](https://www.roosendaal.nl/) (theme stylesheet `sage/public/build/assets/frontend-*.css`, measured on 26 November 2026) is the source for the brand layer and the buttons of this design system. The Conduction buttons (`utrecht.button.*`, green without rounded corners) stay as they are.

| Token                             | Value                                                                                                | Used on roosendaal.nl for           |
| --------------------------------- | ---------------------------------------------------------------------------------------------------- | ----------------------------------- |
| `owc.color.primary`               | `#046a38`                                                                                            | links and the green menu button     |
| `owc.typography.font-family.sans` | museo-sans                                                                                           | all text, including headings        |
| `owc.typography.font-size.*`      | sm `clamp(0.875rem, …, 1rem)`, base `clamp(0.875rem, …, 1.125rem)`, lg `clamp(0.875rem, …, 1.25rem)` | small text, body text and lead text |
| `owc.typography.line-height.base` | 1.55                                                                                                 | body text                           |
| `owc.button.*`                    | radius 0.375rem, padding 1.35em 1.77em, `clamp(0.938rem, …, 1.125rem)`, weight 500                   | buttons                             |
| `owc.focus.outline-offset`        | 4px                                                                                                  | the focus outline                   |
| `denhaag.button.primary-action.*` | `#f9b000` with black text, hover `#e8a200`                                                           | the primary (yellow) button         |
| `nl.button.*`                     | `#f9b000` with black text, hover, active and focus `#e8a200`                                         | the primary (yellow) button         |

museo-sans is a commercial font, served on the website through Adobe Fonts. This theme does not include it; without the font the text falls back to the browser's sans-serif font. The Conduction set includes font files for MuseoSans; this theme does not, for the same reason.

The Conduction set has no focus outline tokens, so the outline keeps the solid outline in the primary colour from `@openwebconcept/design-tokens`.

### Contrast corrections

These Conduction tokens do not meet WCAG 2.2 AA. The theme uses the nearest colour that does. In the Conduction files the corrected token has a description with the Conduction value; the step marker colours are in the process steps of this design system, which use the alert colours of `basis.color.positive` and `basis.color.warning`.

| Token                                                 | Conduction | Theme     | Reason                                                 |
| ----------------------------------------------------- | ---------- | --------- | ------------------------------------------------------ |
| `utrecht.breadcrumb-nav.link.hover.color`             | `#328160`  | `#bfe3c0` | 1.6:1 on the green breadcrumb bar `#006139`, now 5.4:1 |
| `utrecht.calendar.table.days-item-day.is-today.color` | `#238527`  | `#228226` | 4.4:1 on `#ebfaeb`, now 4.5:1                          |
| `denhaag.step-marker.checked.color`                   | `#28a745`  | `#155724` | 2.5:1 on `#d4edda`, now 7.0:1                          |
| `denhaag.step-marker.warning.color`                   | `#ffc107`  | `#856404` | 1.5:1 on `#fff3cd`, now 5.0:1                          |

Disabled states are exempt from the contrast requirement and stay as they are.

### Deliberate differences

From the Conduction set, in the tokens of this design system:

- The brand layer follows the website (see above): the primary colour, the font, the body text sizes and the line height. Links use the primary colour.
- Headings (`nl.heading.*`) take over the Conduction sizes, colour (`#014b2c`), weight and line heights, in the font of the website. Headings 1 to 3 scale down slightly on small screens, but never below the size of the next heading. The Conduction set has no heading 6, so heading 6 takes the values of heading 5.
- The case card (`denhaag.case-card.*`) shows the title in the primary colour of the website instead of the Conduction `#328160`, which does not meet 4.5:1 on the tinted background of the Den Haag case card (4.2:1). The case card keeps its folder shape; it takes over the radius, the padding and the date colour from the Conduction card.

From the website:

- Buttons on the website have a fixed height (4.1em) with a small vertical padding (0.5em). The theme has no height token, so it uses the vertical padding (1.35em) that gives the same height.
- Links on the website turn light green (`#32a936`) on hover. That colour has a contrast of 3.1:1 on white, which does not meet WCAG 1.4.3, so the theme does not take it over.
- The theme does not take over the light weight (300) of body text on the website, for readability.
- The website shows the focus outline in the browser's own style (`outline-style: auto`). The theme keeps the solid outline in the primary colour from `@openwebconcept/design-tokens` and only takes over the offset.

## Installation

```bash
pnpm add @openwebconcept/theme-roosendaal
```

## Usage

### CSS

```css
@import '@openwebconcept/theme-roosendaal/dist/index.css';
```

### SCSS

```scss
@import '@openwebconcept/theme-roosendaal/dist/variables';
```

### JavaScript

```js
import tokens from '@openwebconcept/theme-roosendaal';
```

## Building

```bash
pnpm run build
```

## Development

```bash
pnpm run watch
```
