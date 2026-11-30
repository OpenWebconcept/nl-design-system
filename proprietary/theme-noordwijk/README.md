# Noordwijk Theme

Design tokens for the Noordwijk municipality theme.

## Sources

The theme combines two sources:

1. The website [noordwijk.nl](https://www.noordwijk.nl/) (theme stylesheet `sage/public/build/assets/frontend-*.css`), measured on 26 November 2026, for the primary colour, the font, the weight (300) of the body text and the buttons.
2. The [Noordwijk set in the Conduction theme repository](https://github.com/ConductionNL/conduction-theme/tree/d1107833d3e97a03f5ccf62a5fd7d31cb945d0af/municipalities/noordwijk-design-tokens) (`main`, commit `d110783`) for the size and line height of the body text and for the other components: headings, paragraphs, links, the focus outline, alerts, tabs, process steps, the number badge, the description list, the file and the case card.

### From the website

| Token                             | Value                                                                                 | Used on noordwijk.nl for                                   |
| --------------------------------- | ------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `owc.color.primary`               | `#2c2276`                                                                             | links, headings and the primary button                     |
| `owc.typography.font-family.sans` | Roboto                                                                                | all text, including headings                               |
| `owc.typography.font-weight.base` | 300                                                                                   | body text                                                  |
| `owc.button.*`                    | radius 5px, padding 1.4em 1.8em, `clamp(0.8255rem, …, 0.9091rem)`, weight 500         | buttons                                                    |
| `owc.focus.outline-offset`        | 4px                                                                                   | the focus outline                                          |
| `denhaag.button.font-family`      | Roboto Slab                                                                           | buttons                                                    |
| `nl.button.*`                     | Roboto Slab; primary `#2c2276`, hover `#221a5a`; secondary `#417aa9`, hover `#37678f` | the primary (dark blue) and secondary (light blue) buttons |

The website uses a body text size of `clamp(0.875rem, …, 1rem)` and a line height of 1.75; the theme follows the Conduction set for these (see below).

### From the Conduction set

| Token                                                              | Value                                                                                                                                                |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `nl.heading.level-1` to `5`                                        | colour `#2c2276`; sizes 36, 26, 21, 16 and 14px; weights 700, 700, 300, 300 and 300; margins 18px above and 48, 48, 32, 24 and 24px below            |
| `nl.link`, `denhaag.link`                                          | hover `#16113b`, underline offset 0.25em                                                                                                             |
| `basis.focus.outline-color`                                        | `#000000`                                                                                                                                            |
| `denhaag.alert.*`                                                  | info `#004085` on `#cce5ff`, error `#721c24` on `#f8d7da`, success `#155724` on `#d4edda`, warning `#856404` on `#fff3cd`; 8px between icon and text |
| `denhaag.tabs.*`                                                   | text `#4a4a4a`, weight 300 (selected 700), 1rem, padding 8px 14px, panel padding 24px, border `#d1d1d1`                                              |
| `denhaag.process-steps.*`                                          | heading 1.125rem bold in `#000000`, step distance 10px, markers of 30px in the colours of the alerts                                                 |
| `nl.number-badge.*`                                                | white on `#2c2276`, round, 1rem, weight 300, padding 4px                                                                                             |
| `denhaag.description-list.*`                                       | margins 16px                                                                                                                                         |
| `owc.typography.font-size.base`, `owc.typography.line-height.base` | 1rem, 1.5 (body text)                                                                                                                                |
| `nl.paragraph.*`                                                   | `#000000`, no margins; size, weight and line height of the body text                                                                                 |
| `denhaag.file.*`                                                   | border `#d1d1d1`, radius 5px, padding 18px, 8px between icon and text                                                                                |
| `denhaag.case-card.*`                                              | radius 5px, padding 18px, title `#2c2276`, date `#00784a`                                                                                            |

The Conduction set and the [Noordwijk tokens in the NL Design System themes repository](https://github.com/nl-design-system/themes/tree/main/proprietary/noordwijk-design-tokens) agree with the website on the primary colour `#2c2276`, Roboto for text and Roboto Slab for buttons. Earlier versions of this theme used `#417aa9` as the primary colour; on the website that is the secondary colour (the light blue button), so the primary colour is now `#2c2276`.

Deliberate differences from the sources:

- The buttons follow the website. The Conduction set has a light blue default button (`#6096c7`, hover `#4685be`) with white text, which does not meet the WCAG contrast of 4.5:1 (3.1:1 and 3.9:1).
- The Conduction headings have a fixed size. The theme uses these sizes from a viewport of 1440px and scales headings 1 to 3 down to the sizes of `@openwebconcept/design-tokens` on small screens, so long words fit on a phone. Heading 5 uses weight 300: the Conduction token asks for 100, but the set does not load Roboto in weight 100, so it shows as 300. The Conduction set has no heading 6, so it keeps the defaults.
- The process step markers use `#155724` instead of `#28a745` for a completed step and `#856404` instead of `#ffc107` for a warning, because the Conduction colours do not meet the WCAG contrast of 3:1 on their background (2.5:1 and 1.5:1). The Conduction set gives each marker state its own border width; the Den Haag step marker has a single border width, so the theme keeps the default.
- The case card shows the date in `#00784a` instead of `#007c4c`, because `#007c4c` does not meet the WCAG contrast of 4.5:1 on the light background of the card (4.4:1). The Conduction card is white, but the Den Haag case card has a tinted background in the primary colour, so the theme keeps that and only takes over the radius, the padding and the colours of the title and the date.
- The Conduction file (download card) and card set a size and weight for the title; the Den Haag file and case card have no tokens for these, so they keep their defaults.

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
