# Personal Profile Card

A responsive personal profile card for Himanshu Singh, a Backend Software Engineer with 1.5+ years of experience. It highlights professional focus and technical skills for the AveFold practical assignment.

## Live Demo

[View the live profile](https://himanshu6306singh.github.io/avefold-profile-card/) · [GitHub repository](https://github.com/himanshu6306singh/avefold-profile-card)

## Features

- Responsive desktop, tablet and mobile layout
- Light and dark themes with saved preference and system theme detection
- Copy Profile with success and failure feedback
- Keyboard-operable controls, visible focus indicators and screen reader feedback

## Technology Stack

HTML5, CSS3, vanilla JavaScript and the Node.js built-in test runner.

## Getting Started

Open `index.html` in a modern browser. Keep `profile-portrait.jpg` in the same directory.

Alternatively, run a local HTTP server from the project directory.

```sh
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000).

## Project Structure

```text
.
├── index.html
├── profile-portrait.jpg
├── tests/
│   └── profile.test.cjs
└── README.md
```

## Technical Decisions

Vanilla JavaScript keeps the page self-contained without a framework or build step. CSS variables share theme colors across components. Local storage retains the selected theme on refresh. Node.js's built-in test runner provides behavior tests without adding dependencies.

## Automated Testing

With Node.js 20 or newer, run

```sh
node --test tests/profile.test.cjs
```

The latest run passed 7 of 7 tests. The tests use a simulated DOM to cover theme selection and persistence, accessible toggle state, copied profile text and clipboard fallback and failure.

## Browser Compatibility

| Browser | Testing status |
| --- | --- |
| Chrome — Desktop | Passed manual checks |
| Chrome — Mobile emulation | Passed visual check |
| Safari | Not verified — access timed out |
| Brave | Not verified — access unavailable |
| Firefox | Not tested |

Chrome checks covered rendering, theme switching, refresh persistence and copy feedback. Mobile rendering was checked in Chrome device emulation.

## Known Limitations

Clipboard and local storage availability depend on browser permissions and context. Copy Profile attempts a legacy fallback if the Clipboard API is unavailable or rejects the request. Local file storage behavior varies by browser, so the HTTP server is an alternative if persistence fails.

The portrait is AI-generated. The page requires the accompanying image file.
