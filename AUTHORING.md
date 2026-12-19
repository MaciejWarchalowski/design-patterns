# Authoring a pattern page

Every GoF pattern has its own page at `<slug>/index.html`. Every category has an overview and comparison page at `creational/`, `structural/` and `behavioral/`. The site is plain static HTML with no build step, served by GitHub Pages.

**Reference page:** `mediator/index.html`. Copy its structure and tone exactly.

## Shared files (do not edit from a pattern page)

- `assets/site.css`: all styles. Use its classes and add no new colours or fonts. Use at most a few inline `style` attributes.
- `assets/diagram.js`: exposes `window.DP`. See the comment at the top of the file. `new DP.Diagram(svg, logUl)` gives you `node`, `edge` (with an optional `label`), `send` (an animated packet, returns a Promise), `flash`, `sub`, `label`, `cls`, `run` (an animation queue), `log` and `clear`. Helpers: `DP.$`, `DP.mk`, `DP.bars`, `DP.seg`, `DP.sleep`, `DP.esc`. The file also wires up code tabs, Copy buttons and `.stack` table labels.
- `assets/catalog.js`: the list of patterns. It fills the grouped top navigation and the previous/next pager from `<body data-page="slug">`.

## Page skeleton

```
<head>  same meta, fonts and stylesheet links as mediator/index.html
        <title>{Pattern} pattern · GoF design patterns</title>
        <meta name="description" content="…">
<body data-page="{slug}">
<nav class="top" id="top" aria-label="Site"><a class="home" href="../">GoF design patterns</a></nav>

<header class="band alt">            HERO: .wrap.hero
  <figure>                           the main interactive diagram (svg.dg with an id, role="img", aria-label) + figcaption
  <div>                              p.kicker > a[href="../{category}/"] "{Category} pattern"
                                     h1 {Pattern}
                                     p.lede  the intent, paraphrased in plain words
                                     controls (.ctl, .seg, buttons, range), optional .bars readout, ul.log

<section class="band" id="how">      h2 that states the point in words, not "How it works"
  .g2: left = h3 The problem / h3 The fix / h3 Roles (dl.roles) / h3 Use it when (ul.pl) / p.mute the GoF book's own example
       right = a second figure: a realistic, hands-on demo, or a contrast such as with/without the pattern

<section class="band alt" id="code"> h2 "In code and in the wild"
  .g2: left = .code block (TypeScript first; optional extra language tabs; always a Copy button)
       right = h3 Where you see it (ul.pl, real libraries and frameworks) + .pc with Strengths / Watch out for

<section class="band" id="compare">  h2 "Compared with similar patterns"
  .pairs: 2–4 articles "{Pattern} vs <a href=../other/>Other</a>", each ending in p.tell with b "Tell-tale sign:"
          plus one "Often used together" article
  then a link to ../{category}/

<footer class="band alt">            nav.pager#pager (left empty: catalog.js fills it) + the source note
<script src="../assets/diagram.js"></script>
<script src="../assets/catalog.js"></script>
<script>{ … page code wrapped in a block … }</script>
```

## Rules

- **The demo shows the mechanism working.** The reader clicks or changes something and watches messages and objects move. Show the before and after (for example, with and without the pattern), or a number that the pattern changes, as `.bars`. Each action writes one plain sentence to the log saying what happened and why it matters.
- **SVG:** a `viewBox` about 520 wide (520×380 to 520×450), and node labels of one to three words. Draw nothing below 13px. Label edges only where that adds meaning. Use the node classes `hub` (the central or key object), `acc` (a red highlight, used sparingly), `ghost` and `end`.
- **Layout:** it must work at 360px wide and at about 700px beside a chat. Controls need 44px targets and stable ids. Every interactive SVG node gets `tabindex="0"`, `role="button"`, an `aria-label` and Enter/Space handling.
- **Code:** idiomatic and compilable TypeScript, 25–50 lines, with comments only where they teach. Escape `<`, `>` and `&` inside `<pre>`, and use `<span class="c">` for comments.
- **Writing:** plain, direct sentences. Paraphrase the GoF book and never quote it. No filler, no emoji. Name real-world uses accurately; if unsure, leave it out.
- **Links:** to other patterns use `../{slug}/`. Valid slugs: abstract-factory, builder, factory-method, prototype, singleton, adapter, bridge, composite, decorator, facade, flyweight, proxy, chain-of-responsibility, command, interpreter, iterator, mediator, memento, observer, state, strategy, template-method, visitor. Category pages: creational, structural, behavioral.
- **Scripts:** no libraries. Wrap the whole page script in `{ }`, declare before use, and use `textContent` for any text the user typed. Check syntax with `node --check` on the extracted inline script.

## Category pages (`{category}/index.html`, `data-page="{category}"`)

1. **Hero:** "{Category} patterns compared", a lede, and a `.minis` grid with one small animated diagram per pattern (viewBox 260×170), each with a caption naming the pattern and its shape. A "Play all" button starts them.
2. `.tiles`: one link per pattern, with the pattern name in `<b>` and a one-line intent in `<span>`.
3. **"Side by side":** `table.stack.wide` with one row per comparison dimension and one column per pattern.
4. **"How to tell them apart":** `.pairs` covering the pairs people confuse most, each ending with a tell-tale sign.
5. **"Which one fits?":** `ol.steps`, with each step a situation leading to a pattern link.
6. A footer with the source note. There is no pager on category pages.
