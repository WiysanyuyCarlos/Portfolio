# Wiysanyuy Carlos Portfolio

A responsive personal portfolio website for Wiysanyuy Carlos Mburinyuy, showcasing video editing work, software projects, technical skills, and contact channels.

## Features

- Responsive navigation across all pages
- Home page with profile, introduction, skills, and social links
- Portfolio page with:
  - Video editing and motion showcase
  - Category filters for anime, promotional, and narrative edits
  - Inline video playback with native play, pause, seek, and volume controls
  - Software engineering project timeline
- Contact page with a contact form and direct communication links
- Scroll reveal animations and decorative parallax effects
- Responsive layout for desktop, tablet, and mobile screens

## Pages

| Page | Description |
| --- | --- |
| `index.html` | Home page, profile introduction, expertise, and skills |
| `portfolio.html` | Video editing gallery and software engineering projects |
| `contact.html` | Contact form and direct social/contact channels |

## Project Structure

```text
portfolio-website/
├── index.html
├── portfolio.html
├── contact.html
├── styles.css
├── script.js
├── images/
├── images software/
└── videos/
```

- `styles.css` contains the shared visual styles and responsive layout rules.
- `script.js` contains navigation, animations, portfolio filtering, video playback, and contact-form behavior.
- `images/` and `images software/` contain portfolio and profile imagery.
- `videos/` contains the local video assets used by the portfolio gallery.

## Running Locally

This project does not require a build step or package installation.

### Option 1: Open directly

Open `index.html` in a browser.

### Option 2: Use a local server

Using a local server is recommended for more consistent video and asset loading.

With Python installed:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

You can also use the Live Server extension in VS Code.

## Updating Content

- Edit page text and project details directly in the HTML files.
- Add or replace images inside `images/` or `images software/`.
- Add video files to `videos/`, then update the matching `data-src` and `<source>` values in `portfolio.html`.
- Update social links and contact information in `index.html` and `contact.html`.
- Adjust shared colors, spacing, typography, and responsive rules in `styles.css`.

## Contact Form Note

The contact form currently validates the fields and displays a simulated success message in the browser. It does not send data to a backend or email service. A form service or server-side endpoint must be connected before using it for production inquiries.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Local MP4 video assets
- Google Fonts (Inter)

## License

This portfolio is a personal website. Contact the owner before reusing its text, images, videos, or branding.
