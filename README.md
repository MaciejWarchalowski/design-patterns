# GoF design patterns, interactive

Interactive explainers for all 23 patterns from *Design Patterns: Elements of Reusable Object-Oriented Software* (Gamma, Helm, Johnson, Vlissides, 1994).

**Live site:** https://maciejwarchalowski.github.io/design-patterns/

Each pattern has its own page with:

- a live diagram you click to watch messages and objects move,
- a second hands-on demo, often the same problem solved with and without the pattern,
- TypeScript code you can copy (some pages add Java, Python or JavaScript),
- real-world uses, strengths and pitfalls,
- a comparison with the patterns it's most often confused with.

Each category also has an overview page that compares all of its patterns: animated mini diagrams, a side-by-side table, how to tell confusable pairs apart, and a guide to choosing one.

| Creational | Structural | Behavioral |
|---|---|---|
| [Abstract Factory](abstract-factory/) | [Adapter](adapter/) | [Chain of Responsibility](chain-of-responsibility/) |
| [Builder](builder/) | [Bridge](bridge/) | [Command](command/) |
| [Factory Method](factory-method/) | [Composite](composite/) | [Interpreter](interpreter/) |
| [Prototype](prototype/) | [Decorator](decorator/) | [Iterator](iterator/) |
| [Singleton](singleton/) | [Facade](facade/) | [Mediator](mediator/) |
| | [Flyweight](flyweight/) | [Memento](memento/) |
| | [Proxy](proxy/) | [Observer](observer/) |
| | | [State](state/) |
| | | [Strategy](strategy/) |
| | | [Template Method](template-method/) |
| | | [Visitor](visitor/) |
| [Compare creational](creational/) | [Compare structural](structural/) | [Compare behavioral](behavioral/) |

## How it's built

Plain static HTML with no build step and no dependencies apart from Google Fonts.

- `assets/site.css`: the shared styles.
- `assets/diagram.js`: a small SVG diagram engine with nodes, edges and animated message packets.
- `assets/catalog.js`: the pattern list. It drives the grouped navigation menus and the previous/next links on every page.
- `<slug>/index.html`: one folder per pattern, so URLs stay clean (`/observer/`).

See [AUTHORING.md](AUTHORING.md) for the page structure and rules.

## Running locally

The pages load shared scripts, so serve the folder rather than opening files directly:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000/.
