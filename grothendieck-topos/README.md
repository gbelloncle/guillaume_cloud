# Sheaf Glass — an interactive walk through Grothendieck topoi

**[Live demo →](https://claude.ai/code/artifact/61f90246-626c-402d-b597-a641bd6363b5)**

A single self-contained HTML page that explains Grothendieck topos theory from
first principles, building up example by example: categories → presheaves →
the sheaf condition → sites and covering sieves → sheaves on a site → the
subobject classifier → a gallery of real-world topoi.

The whole page is framed as a stained-glass window: each stage of the theory
is a leaded "pane," because that's what a sheaf actually is — local pieces of
data, glued together wherever they overlap, into one coherent picture.

## What's inside

| Pane | Idea | What you do |
|---|---|---|
| I | A category is dots and arrows | Click two arrows that share an object to compose them; flip the whole diagram to `Cᵒᵖ` |
| II | A presheaf assigns data to every piece, backwards | Draw a function by hand on a rod, then drag a window to see it restricted |
| III | The sheaf condition: agree locally, glue globally | Draw two overlapping local sections and watch them glue — or fail to, with the classic "locally constant" counterexample alongside it |
| IV | Sites: covers for categories with no geometry | Click arrows into an object to build a covering sieve, with live closure and covering checks |
| V | Sheaves on a site → the topos | Drag the boundary of a predicate and watch why topos logic is intuitionistic, via the subobject classifier `Ω` |
| VI | A gallery of topoi | Five real examples, from `Sh(pt) ≅ Set` to the étale topos |

Formal statements (the sheaf axioms, the Grothendieck topology axioms) are
tucked into collapsible "fine print" sections throughout, so the main text
stays readable while the rigor is one click away.

## Viewing it

It's one file with no build step and no dependencies beyond a Google Fonts
stylesheet:

```
open index.html
```

or just double-click it, or serve the folder with any static file server.
Everything else — the diagrams, the draw pads, the sieve builder — is plain
SVG and vanilla JavaScript.

## Design

- **Type**: [Fraunces](https://fonts.google.com/specimen/Fraunces) for
  display headings, [Source Serif 4](https://fonts.google.com/specimen/Source+Serif+4)
  for body text, [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono)
  for category notation and labels.
- **Color**: a single deliberate dark theme — night-stone ground, lead-came
  structural lines, four jewel accents (sapphire, garnet, emerald, amber)
  tied to meaning rather than decoration.
- **No frameworks**: plain HTML/CSS/JS, hand-built SVG diagrams driven by
  pointer and keyboard events.

## Further reading

- Mac Lane & Moerdijk, *Sheaves in Geometry and Logic*
- Grothendieck & Verdier, *SGA 4*
- Caramello, *Theories, Sites, Toposes*
