# Heinz Maxielle M. Bautista — Personal Portfolio

A responsive portfolio created for the Mata Technologies IT & Operations Skills Showcase Challenge. It presents my background as a fourth-year BS Information Technology student, selected projects, current tools, public GitHub repositories, and contact information.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Public GitHub REST API

## Main features

- Responsive light and dark themes with saved preferences
- Four featured projects with authentic screenshots and detail galleries
- Project filtering and accessible project modals
- Public GitHub repository loading with caching, retry, empty, error, and rate-limit states
- Demonstration contact form with accessible client-side validation
- Keyboard navigation, reduced-motion support, scroll reveals, card tilt, magnetic buttons, and cursor glow

## Local setup

No build step or package installation is required. Serve the repository through a local HTTP server, then open the displayed address in a browser.

```powershell
php -S 127.0.0.1:8080
```

Python can be used instead when PHP is unavailable:

```powershell
python -m http.server 8080
```

## Project structure

```text
assets/
  icons/                  Favicon assets
  images/profile/         Profile photograph location
  images/projects/        Optimized project screenshots
index.html                Page structure and content
style.css                 Themes, layout, responsive styles, and animation
script.js                 Interactions, project data, form validation, and GitHub API
```

## Contact form

The contact form is a front-end demonstration. It validates the name, email, and message fields and displays a success notification, but it does not transmit or store messages. Direct email and copy-email options remain available.

## GitHub API

The repository section reads public repositories for `bautistaheinzmaxielle-dot` from the unauthenticated GitHub REST API. Responses are normalized before rendering, cached locally for 30 minutes, and displayed using safe DOM APIs. No API token is included or required.

## Credits

- Typography: Inter and Space Grotesk from Google Fonts
- Repository data: GitHub REST API
- Project screenshots: captures from the four featured projects owned or approved by the portfolio author

## Live deployment

Pending. A public deployment URL will be added during the submission phase.
