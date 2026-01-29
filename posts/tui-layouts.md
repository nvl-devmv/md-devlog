# Notes on terminal UI layout

I've been building a small TUI and the hardest part isn't rendering — it's
layout. Flexbox spoiled me. In a terminal you're back to computing widths by
hand, and every off-by-one is a visible glitch.

The trick that helped: treat the screen as a tree of boxes, measure bottom-up,
place top-down. Same as the browser, just without the browser.
