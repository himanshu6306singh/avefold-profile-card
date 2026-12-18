# Personal Profile

A responsive, dependency-free profile card for Himanshu Singh, built with HTML, CSS and JavaScript.

## Run locally

Open `index.html` in a modern browser. No installation or build step is required.

For a local HTTP origin, you can also run:

```sh
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## Features

- Profile with role, experience, professional focus and technical skills
- Responsive desktop and mobile layouts
- Light and dark themes with saved preference
- System theme detection before a preference is saved
- Copy Profile with success and failure feedback
- Keyboard-accessible controls and visible focus indicators

## Tests

With Node.js 20 or newer installed, run:

```sh
node --test tests/profile.test.cjs
```

The tests use Node's built-in test runner and a simulated DOM to check theme selection, persistence, profile text and clipboard fallback behavior.

## Project structure

- `index.html` contains the page, styles and browser logic.
- `profile-portrait.jpg` is an AI-generated professional portrait based on the supplied reference.
- `tests/profile.test.cjs` contains automated behavior tests.

## Browser notes

Clipboard access depends on browser permissions and context. The page attempts a legacy copy fallback if the Clipboard API is unavailable. Theme persistence depends on local storage being available. Browsers may handle storage for local files differently, so use the local HTTP server if needed.

Chrome was checked for theme switching, refresh persistence, desktop rendering and a mobile device preview. Copy Profile was also verified by pasting the result into TextEdit and checking the name, role, experience, skills and focus. Safari, Brave and Firefox have not been verified.
