# Mediator and similar patterns

An interactive explainer of the Gang of Four **Mediator** pattern, shown next to three related patterns: **Observer**, **Facade** and **Chain of Responsibility**.

**Live demo:** https://maciejwarchalowski.github.io/design-patterns-mediator/

## What's inside

- **Mediator.** Switch a set of UI components between direct wiring and wiring through a mediator. A working login form built on a real `AuthDialog` mediator shows every message as it flows. Code examples in TypeScript, Java and Python.
- **Observer.** A price feed broadcasts to observers that you can attach and detach.
- **Facade.** Place an order with and without an `OrderFacade` to compare.
- **Chain of responsibility.** Send an expense through an approval chain, and see what happens when no one can approve it.
- **Comparison.** Small side-by-side diagrams of all four patterns, a detailed table, pairwise differences and a short guide to choosing one.

## Running locally

It's one self-contained HTML file with no build step. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Pattern intents are paraphrased from *Design Patterns: Elements of Reusable Object-Oriented Software* (Gamma, Helm, Johnson, Vlissides, 1994).
