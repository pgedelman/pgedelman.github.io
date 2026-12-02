# Paul Edelman - Portfolio Website

Welcome to the repository for my personal portfolio website. This project showcases my skills, projects, and professional experience as a Software Engineer and Data Scientist.

**Live Site:** [paul-edelman.com](https://paul-edelman.com)

## About The Project

The site is a single page: an introduction with headline numbers, featured projects, work and research experience, and contact links. All text lives in one data file, so updating the site means editing `src/data/content.ts`.

### Key Features
*   **Editorial layout:** Off-white paper, charcoal ink, and one cobalt accent. Newsreader for headings, IBM Plex Sans for body text, IBM Plex Mono for dates and figures.
*   **Projects:** Three featured projects as numbered rows with measured results, followed by a compact list of other projects.
*   **Skill filter:** Pick a skill to dim projects that don't use it.
*   **Experience:** Rows with a date column; longer roles expand on demand.
*   **Command palette:** Press `Ctrl K` / `⌘ K` to jump to any section, project, or the resume.
*   **In-page PDF viewer:** Resume and research abstract open in a modal with download and open-in-new-tab options.
*   **No-JavaScript fallback:** `public/index.html` has a plain summary with links for visitors and crawlers that don't run JavaScript.

## Built With

*   **Framework:** [React](https://reactjs.org/)
*   **Language:** [TypeScript](https://www.typescriptlang.org/)
*   **Styling:** CSS3 (Custom responsive layouts)
*   **Deployment:** GitHub Pages

## Getting Started

To run this project locally, follow these steps:

### Prerequisites
*   Node.js and npm installed.

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/pgedelman/pgedelman.github.io.git
    cd pgedelman.github.io
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Start the development server**
    ```bash
    npm start
    ```
    The app will run in development mode at `http://localhost:3000`.

## Deployment

The site is served by GitHub Pages from the `gh-pages` branch. To publish:

```bash
npm run deploy   # builds, then pushes build/ to gh-pages
```

`public/CNAME` keeps the `paul-edelman.com` custom domain in every deploy.

## Project Structure

*   `src/data/content.ts`: All site text: profile, stats, projects, experience, skills.
*   `src/App.tsx`: Page sections (hero, projects, experience, contact).
*   `src/components`: Command palette, PDF modal, social links.
*   `src/hooks.ts`: Active-section hook for the nav.
*   `src/styles/site.css`: All styling, including the color tokens.

## Contact

Paul Edelman - LinkedIn

Project Link: https://github.com/pgedelman/pgedelman.github.io
