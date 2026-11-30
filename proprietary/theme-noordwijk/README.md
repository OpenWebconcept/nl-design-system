# Noordwijk Theme

Design tokens for the Noordwijk municipality theme.

## Sources

This theme contains the complete [Noordwijk set from the Conduction theme repository](https://github.com/ConductionNL/conduction-theme/tree/d1107833d3e97a03f5ccf62a5fd7d31cb945d0af/municipalities/noordwijk-design-tokens) (`main`, commit `d110783`), so it can replace `@nl-design-system-unstable/noordwijk-design-tokens`. It outputs the same CSS variables with the same values (`--noordwijk-*`, `--utrecht-*`, `--conduction-*`, `--denhaag-*` and `--open-catalogi-*`), apart from the contrast corrections listed below. The selector is `.theme-noordwijk`, not `.noordwijk-theme`.

The Conduction tokens are in folders per vendor, as in the Conduction repository:

| Folder                          | Contents                                                                                         |
| ------------------------------- | ------------------------------------------------------------------------------------------------ |
| `src/brand/conduction/`         | the Conduction brand tokens (`noordwijk.*`): colours, font sizes, sizes and fonts                |
| `src/common/utrecht/`           | shared Utrecht tokens: action and space                                                          |
| `src/components/utrecht/`       | Utrecht components                                                                               |
| `src/components/conduction/`    | Conduction components                                                                            |
| `src/components/denhaag/`       | the Den Haag components of this design system, including the process steps of the Conduction set |
| `src/components/open-catalogi/` | Open Catalogi components                                                                         |

The tokens of this design system are layered on top of it. Only the brand layer refers to the Conduction set:

```text
noordwijk.*        Conduction brand tokens (src/brand/conduction/)
  ↓
owc.*, basis.*     brand and basis layer (src/brand/, src/basis/)
  ↓
nl.*, denhaag.*    the components of this design system (src/components/nl/, src/components/denhaag/)
```

The components refer to `owc.*` and `basis.*`, never to the Conduction component tokens (`utrecht.*`, `conduction.*`). Where no brand or basis token exists, such as the padding of a card, they have their own value, equal to the Conduction value. The alert colours come from `basis.color.info`, `negative`, `positive` and `warning`, which refer to the alert colours of the Conduction brand tokens.

### From the website

The website [noordwijk.nl](https://www.noordwijk.nl/) (theme stylesheet `sage/public/build/assets/frontend-*.css`, measured on 26 November 2026) is the source for the buttons of this design system. The Conduction buttons (`utrecht.button.*`) stay as they are.

| Token                             | Value                                                                                 | Used on noordwijk.nl for                                   |
| --------------------------------- | ------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `owc.typography.font-family.sans` | Roboto                                                                                | all text, including headings                               |
| `owc.button.*`                    | radius 5px, padding 1.4em 1.8em, `clamp(0.8255rem, …, 0.9091rem)`, weight 500         | buttons                                                    |
| `denhaag.button.font-family`      | Roboto Slab                                                                           | buttons                                                    |
| `nl.button.*`                     | Roboto Slab; primary `#2c2276`, hover `#221a5a`; secondary `#417aa9`, hover `#37678f` | the primary (dark blue) and secondary (light blue) buttons |

### Contrast corrections

These Conduction tokens do not meet WCAG 2.2 AA. The theme uses the nearest colour that does. In the Conduction files the corrected token has a description with the Conduction value; the step marker colours are in the process steps of this design system, which use the alert colours of `basis.color.positive` and `basis.color.warning`.

| Token                                                                                      | Conduction | Theme     | Reason                          |
| ------------------------------------------------------------------------------------------ | ---------- | --------- | ------------------------------- |
| `utrecht.button.background-color`, `border-color`                                          | `#6096c7`  | `#417aa9` | white text 3.1:1, now 4.6:1     |
| `utrecht.button.hover.background-color`, `border-color`                                    | `#4685be`  | `#37678f` | white text 3.9:1, now 6.0:1     |
| `conduction.pagination.current-page`, `page.hover`, `navigation-button.hover` (background) | `#6096c7`  | `#417aa9` | white text 3.1:1, now 4.6:1     |
| `utrecht.calendar.table.days-item-day.hover.background-color`                              | `#6096c7`  | `#417aa9` | white text 3.1:1, now 4.6:1     |
| `utrecht.calendar.table.days-item-day.is-today.color`                                      | `#6096c7`  | `#37678f` | 2.7:1 on `#edebf9`, now 5.1:1   |
| `utrecht.table.row.hover.background-color`                                                 | `#6096c7`  | `#37678f` | `#fafafa` text 3.0:1, now 5.8:1 |
| `denhaag.step-marker.checked.color`                                                        | `#28a745`  | `#155724` | 2.5:1 on `#d4edda`, now 7.0:1   |
| `denhaag.step-marker.warning.color`                                                        | `#ffc107`  | `#856404` | 1.5:1 on `#fff3cd`, now 5.0:1   |

Disabled states are exempt from the contrast requirement and stay as they are.

### Deliberate differences in the tokens of this design system

- Headings 1 to 3 (`nl.heading.*`) use the Conduction sizes from a viewport of 1440px and scale down to the sizes of `@openwebconcept/design-tokens` on small screens, so long words fit on a phone. Headings 4 and 5 use weight 500 instead of the Conduction 300 and 100, so they stand out from the body text (weight 300); heading 4 has the same size as body text. The Conduction set has no heading 6, so heading 6 takes the values of heading 5 and the headings keep getting smaller.
- Body text (`owc.typography.*`) has a line height of 1.5 instead of the 1.5em of the Conduction paragraph, so the line height scales with the font size of nested text.
- The case card (`denhaag.case-card.*`) shows the date in `#00784a` instead of the Conduction `#007c4c`, because `#007c4c` does not meet 4.5:1 on the tinted background of the Den Haag case card (4.4:1). The case card keeps its folder shape; it takes over the radius, the padding and the colours of the title and the date from the Conduction card.

## Installation

```bash
pnpm add @openwebconcept/theme-noordwijk
```

## Usage

### CSS

```css
@import '@openwebconcept/theme-noordwijk/dist/theme.css';
```

### SCSS

```scss
@import '@openwebconcept/theme-noordwijk/dist/variables';
```

### JavaScript

```js
import tokens from '@openwebconcept/theme-noordwijk';
```

## Building

```bash
pnpm run build
```

## Development

```bash
pnpm run watch
```
