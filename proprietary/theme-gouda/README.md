# Gouda Theme

Design tokens for the Gouda municipality theme.

## Sources

This theme contains the complete [Gouda set from the Conduction theme repository](https://github.com/ConductionNL/conduction-theme/tree/d1107833d3e97a03f5ccf62a5fd7d31cb945d0af/municipalities/gouda-design-tokens) (`main`, commit `d110783`), so it can replace `@nl-design-system-unstable/gouda-design-tokens`. It outputs the same CSS variables with the same values (`--gouda-*`, `--utrecht-*`, `--conduction-*`, `--denhaag-*` and `--open-catalogi-*`), apart from the contrast corrections listed below. The selector is `.theme-gouda`, not `.gouda-theme`.

The Conduction tokens are in folders per vendor, as in the Conduction repository:

| Folder                          | Contents                                                                                         |
| ------------------------------- | ------------------------------------------------------------------------------------------------ |
| `src/brand/conduction/`         | the Conduction brand tokens (`gouda.*`): colours, font sizes, sizes and fonts                    |
| `src/common/utrecht/`           | shared Utrecht tokens: action and space                                                          |
| `src/components/utrecht/`       | Utrecht components                                                                               |
| `src/components/conduction/`    | Conduction components                                                                            |
| `src/components/denhaag/`       | the Den Haag components of this design system, including the process steps of the Conduction set |
| `src/components/open-catalogi/` | Open Catalogi components                                                                         |

The tokens of this design system are layered on top of it. Only the brand layer refers to the Conduction set:

```text
gouda.*            Conduction brand tokens (src/brand/conduction/)
  ↓
owc.*, basis.*     brand and basis layer (src/brand/, src/basis/)
  ↓
nl.*, denhaag.*    the components of this design system (src/components/nl/, src/components/denhaag/)
```

The components refer to `owc.*` and `basis.*`, never to the Conduction component tokens (`utrecht.*`, `conduction.*`). Where no brand or basis token exists, such as the padding of a card, they have their own value, equal to the Conduction value. The alert colours come from `basis.color.info`, `negative`, `positive` and `warning`, which refer to the alert colours of the Conduction brand tokens. The focus outline is the blue outline with an 8px offset of the Conduction set.

### From the website

The website [gouda.nl](https://www.gouda.nl/) (theme stylesheet `theme-fusion/frontend.css`, measured on 26 November 2026) is the source for the buttons of this design system. The Conduction buttons (`utrecht.button.*`, with a 3px radius and a `#901009` hover) stay as they are.

| Token                             | Value                                                                           | Used on gouda.nl for                    |
| --------------------------------- | ------------------------------------------------------------------------------- | --------------------------------------- |
| `owc.typography.font-family.sans` | Ubuntu                                                                          | all text                                |
| `owc.button.*`                    | no radius, no border, padding 0.7rem 1.2rem, 1rem, weight 700, line height 1.75 | buttons                                 |
| `denhaag.button.primary-action.*` | hover `#c60e13`                                                                 | the hover colour of the primary button  |
| `nl.button.*`                     | hover `#c60e13`, active `#ba0d12`                                               | the hover and active colours of buttons |

### Contrast corrections

These Conduction tokens do not meet WCAG 2.2 AA. The theme uses the nearest colour that does. In the Conduction files the corrected token has a description with the Conduction value; the step marker colours are in the process steps of this design system, which use the alert colours of `basis.color.positive` and `basis.color.warning`.

| Token                                                                       | Conduction | Theme     | Reason                                                            |
| --------------------------------------------------------------------------- | ---------- | --------- | ----------------------------------------------------------------- |
| `utrecht.link.color`, `hover.color`, `visited.color`                        | `#ea1017`  | `#c60e13` | 4.2:1 on the page background `#f5f5f5`, now 5.6:1                 |
| `utrecht.calendar.table.days-item-day.is-today.color`                       | `#ea1017`  | `#c60e13` | 3.9:1 on `#fde7e8`, now 5.1:1                                     |
| `utrecht.form-input.placeholder.color`, `utrecht.textbox.placeholder.color` | `#808080`  | `#767676` | 4.0:1 on white, now 4.5:1; also used by `conduction.input-select` |
| `denhaag.step-marker.checked.color`                                         | `#28a745`  | `#155724` | 2.5:1 on `#d4edda`, now 7.0:1                                     |
| `denhaag.step-marker.warning.color`                                         | `#ffc107`  | `#856404` | 1.5:1 on `#fff3cd`, now 5.0:1                                     |

Disabled states are exempt from the contrast requirement and stay as they are. `#ea1017` has a contrast ratio of 4.58:1 with white, both as text on white and as white text on the button. This meets WCAG 2.2 AA, but with little margin, so do not make it lighter.

### Deliberate differences in the tokens of this design system

- Headings 1 to 3 (`nl.heading.*`) use the Conduction sizes from a viewport of 1440px and scale down on small screens, so long words fit on a phone, but never below the size of the next heading. Headings 4 and 5 keep the Conduction sizes (1.125rem and 1rem).
- Heading 5 uses weight 500 instead of the Conduction 100, so it stands out from body text of the same size (weight 400). The Conduction set has no heading 6, so heading 6 takes the values of heading 5.
- Body text (`owc.typography.*`) has a line height of 1.5 instead of the 1.5em of the Conduction paragraph, so the line height scales with the font size of nested text.
- The case card (`denhaag.case-card.*`) shows the date in `#6b6b6b` instead of the Conduction `#707070`, because `#707070` does not meet 4.5:1 on the tinted background of the Den Haag case card (4.2:1). The case card keeps its folder shape; it takes over the radius, the padding and the colours of the title and the date from the Conduction card.

## Installation

```bash
pnpm add @openwebconcept/theme-gouda
```

## Usage

### CSS

```css
@import '@openwebconcept/theme-gouda/dist/theme.css';
```

### SCSS

```scss
@import '@openwebconcept/theme-gouda/dist/variables';
```

### JavaScript

```js
import tokens from '@openwebconcept/theme-gouda';
```

## Building

```bash
pnpm run build
```

## Development

```bash
pnpm run watch
```
