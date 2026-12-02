---
order: 4
title: API
listing:
  type: table
---
FastHTML's own source notebooks: the implementation of each module, with examples and tests.

| Title | Description |
|--- |--- |
| [Core](core.md) | The `FastHTML` subclass of `Starlette`. |
| [Components](components.md) | `ft_html` and `ft_hx` functions to add some conveniences to `ft`, along with a full set of basic HTML components, and functions to work with forms and `FT` conversion |
| [Component extensions](xtend.md) | Simple extensions to standard HTML components, such as adding sensible defaults |
| [Javascript examples](js.md) | Basic external Javascript lib wrappers |
| [Pico.css components](pico.md) | Basic components for generating Pico CSS tags |
| [SVG](svg.md) | Simple SVG FT elements |
| [Jupyter compatibility](jupyter.md) | Use FastHTML in Jupyter notebooks |
| [OAuth](oauth.md) | Basic scaffolding for handling OAuth |
| [Command Line Tools](cli.md) | Railway deployment CLI helpers (`railway_link`, `railway_deploy`) |
| [Basic Auth Middleware](authmw.md) | HTTP Basic Authentication middleware and logout helper for FastHTML apps |
| [FastApp](fastapp.md) | The `fast_app` convenience wrapper for creating FastHTML apps and optional SQLite tables |
| [Proxy](proxy.md) | Streaming HTTP responses, bidirectional WebSocket forwarding, and prefix proxy routes |
| [Toaster](toaster.md) | Session-backed toast notifications with HTMX injection for FastHTML apps |
| [Vite](vite.md) | Vite\+ asset headers and development server integration for FastHTML |
