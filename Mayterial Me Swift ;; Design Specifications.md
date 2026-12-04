# Mayterial Me Swift (v1.0)

**Mayterial Me Swift** is a lightweight UI system built on semantic CSS variables and plain web standards. No React, Tailwind, or any heavy stuff here!  It’s built for comfortable reading, clean hierarchy, and easy tinkering in a live CSS playground without losing your mind.

## 1. Core Principles

Everything in **Mayterial Me Swift** boils down to four ground principles:

1. **Legibility First:** Reading long walls of text shouldn't feel like terrible. Line lengths stay capped with `--max-w`, type scales nicely, and dark surfaces skip the harsh `#000`/`#fff` stuff unless high-contrast mode is flipped on.

2. **Zero-Bloat Architecture:** In here, there's only plain CSS custom properties and vanilla JS. No build steps, no compilers no nothin' here. Even if external fonts or scripts completely pass away on a flaky connection, the page still works and stays readable.

3. **Predictable States & Keyboard Focus:** Interactive stuff (links, buttons, inputs, selects, tabs, dialogs) obviously needs hover, active, disabled, and `:focus-visible` states (`2px solid var(--link)`). 

4. **Theme Consistency & Restraint:** Keep surfaces, borders, and spacing clean without killing everything in massive drop shadows or 10 million animations. Every theme stylesheet shares the exact same class names and layout rules so switching themes doesn't make the layout feel different and/or weird.

## 2. Design Tokens

Instead of scattering random hex codes and magic pixel numbers across your CSS, everything pulls from semantic variables on `:root`. Change it once & update it everywhere!

### Color & Surface Tokens

| Token | Default (`styles.css`) | Charcoal (`styles-charcoal.css`) | What It's For [usually] |
| ----- | ----- | ----- | ----- |
| `--bg` | `#16181d` | `#23272e` | Main page canvas |
| `--surface` | `#1e2128` | `#2c313a` | Panels, sections, buttons, modals |
| `--surface-2` | `#252932` | `#353b46` | Nested cards and active tab panels |
| `--text` | `#b8beca` | `#c8ceda` | Regular body text |
| `--muted` | `#7c8494` | `#8b93a3` | Secondary text, hints, captions, footers |
| `--heading` | `#e4e8f0` | `#eef1f6` | Headings (`h1`–`h3`), labels, active controls |
| `--border` | `#2e333e` | `#3f4654` | Borders, dividers, control outlines |
| `--link` | `#6ab0f3` | `#74b9ff` | Unvisited links, hover borders, focus rings |
| `--visited` | `#b57edc` | `#c39be8` | Visited links (`a:visited`) |
| `--ok` | `#58c78a` | `#63cf93` | "Everything is fine" status badge |
| `--warn` | `#e5b55c` | `#ecc067` | "Heads up" warning badge |
| `--bad` | `#e56b6b` | `#ec7878` | Errors, danger buttons, "You broke" messages |

### Layout, Typography & Spacing Tokens

| Token | Default Value | What It Does |
| ----- | ----- | ----- |
| `--max-w` | `68ch` | Default reading width (`960px` with `.wide-layout`) |
| `--fs` | `18px` | Base font size (`16px` with `.compact-ui`) |
| `--lh` | `1.65` | Base line height (`1.45` with `.compact-ui`) |
| `--pad` | `20px` | Standard box/card padding (`14px` with `.compact-ui`) |
| `--gap` | `14px` | Standard grid and vertical spacing (`10px` with `.compact-ui`) |

## 3. Typography & Measure Rules

- **Sans Typeface:** `"Open Sans"` up front, and it falls back to system (`-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`) if Google Fonts decides to sleep.

- **Monospace Typeface:** `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` for `code`, `pre`, and token readouts.

- **Reading Measure:** Keep body copy inside `.wrap` capped at `--max-w` (`68ch` by default) so your eyes don't have to run to find the start of the next line.

- **Fine Print Floor:** Secondary micro-copy (`.ant-text`) uses `--muted` and stays readable without getting in the way of the actual content.

## 4. Mode Modifiers & Footer Theme Switcher

Pages support quick on-the-fly tweaks via `body` classes, plus a theme switcher tucked into the footer:

- **`body.high-contrast`:** Increases contrast across backgrounds, text, headings, borders, and links for seperation.

- **`body.inverted`:** Puts `filter: invert(1) hue-rotate(180deg)` on the page to switch dark mode into light mode in one line while keeping colors from looking weird.

- **`body.wide-layout`:** Stretches `--max-w` from `68ch` to `960px` when grids, forms, or big tables need room.

- **`body.compact-ui`:** Tightens `--fs` (`16px`), `--lh` (`1.45`), `--pad` (`14px`), and `--gap` (`10px`).

- **Footer Theme Dropdown (required !!):** Every page needs a `<select>` dropdown in its `<footer>` that swaps `<link id="themeSheet">` between `styles.css` and `styles-charcoal.css`, saving the pick in `localStorage` so it actually remembers what you chose on reload.

## 5. Standard Components & JavaScript

- **CoreUI:** Keep class names identical across themes for `.panel`, `.sample`, `.grid`, `.card`, `.notice`, `.badge` (`.ok`, `.warn`, `.bad`), `.text-input`, `.select-input` (including `.is-error` and `:disabled`), `.table-wrap`, `.tablist` / `.tab-btn` / `.tabpanel`, and `<dialog class="modal">`.

- **JavaScript:** Drop `// @ts-check` at the top of `.js` files and use JSDoc `@type` / `@param` comments where needed. You get type safety without that TypeScript stuff.

## 6. Component & Page Checklist

Before calling a page or component done, do a quick check to ensure it fits **Mayterial Me Swift**:

- [ ] `box-sizing: border-box` is set globally (no surprise width math!!)

- [ ] Semantic CSS variables (`--bg`, `--surface`, `--surface-2`, `--text`, `--muted`, `--heading`, `--border`, `--link`, `--visited`, etc.) are used instead of hardcoded hex

- [ ] Class names, layout rules and component states match across all theme stylesheets.

- [ ] The footer theme dropdown actually works and persists via `localStorage`.

- [ ] Interactive controls have proper `:hover`, `:disabled`, and `:focus-visible` states.

- [ ] Every `.js` file passes `// @ts-check` without complaining.

## 7. Fallbacks
If you are targetting a no JavaScript environment for whatsoever reason, possibly for legacy devices and such, you may exclude out the `localStorage` persistence, and if required, you may exclude the theme switcher.

### [Mayterial Me Swift (v1.0)](https://github.com/frizzy-cmd/mayterial-me) is made by [Maylan](https://github.com/frizzy-cmd).