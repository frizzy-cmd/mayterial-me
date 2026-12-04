# Mayterial Me Swift (v1.0)
**Mayterial Me Swift** is a lightweight UI system built on semantic CSS variables and plain web standards. No React, Tailwind, or any heavy stuff here!  It’s built for comfortable reading, clean hierarchy, and easy tinkering in a live CSS playground without losing your mind.

## Why This Exists

 *Some* UI kits feel super heavy just to style a button and a card. **Mayterial Me Swift** keeps things small and predictable:

- **Legibility first:** Line lengths stay bounded by `--max-w`, typography scales cleanly, and dark surfaces avoid harsh `#000`/`#fff` glare unless high-contrast mode is turned on.
- **Zero-bloat architecture:** Plain CSS variables and vanilla JavaScript. Even if external fonts or scripts fail to load, the page stays readable and usable!
- **Predictable focus & states:** Interactive controls have clear hover, active, disabled, and `:focus-visible` states (`2px solid var(--link)`)
- **Theme consistency:** Multiple theme stylesheets share the exact same class names and layout rules so switching themes does not kill the page.

## Quick Start

1. Drop your stylesheet (`styles.css` or `styles-charcoal.css`) and optional JS files into your project.
2. Include the theme stylesheet in your HTML `<head>`:

```html
<link id="themeSheet" rel="stylesheet" href="styles.css">

```

3. Add a theme `<select>` inside `<footer>` and persist the selection in `localStorage` so reloads remember what the user picked.

## Info

### Stylesheets

* `styles.css` - Default dark palette (`#16181d` canvas, `#1e2128` surface).
* `styles-charcoal.css` - Slightly lighter charcoal palette (`#23272e` canvas, `#2c313a` surface).
* Read `Mayterial Me Swift ;; Design Specifications.md` for more information!!
* You can visit my other example files for reference. (e.g, script.js, index.html, etc)
* Test out [Mayterial Me](https://mayterialme.pages.dev/) here

:) <br><br><br>
actually i made ts for myself but ykw just make it open
