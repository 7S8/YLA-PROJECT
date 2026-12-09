# YLA PROJECT — Youth Leadership & Advancement

A trilingual (English · Русский · O‘zbek) youth platform. Members can:

- create a profile;
- choose the directions where they want support;
- sign up for events and volunteering;
- use the GPA, grade and IELTS calculators;
- download their YLA member card.

**Live site (after GitHub Pages is turned on):** https://7s8.github.io/YLA-PROJECT/

## Sections
Dashboard · Profile and member card · AI Assistant · Programs (8 directions) · Calculators · Free AI models · Mentors · Opportunities · Startup & Innovation · Research · Events · Volunteering · Community · News · Partners · Contact · Admin.

## How this GitHub version works
- It is a static site with no server.
- Profiles, registrations and admin changes are saved **only in the visitor's own browser** (localStorage). The data is not shared between people or devices.
- Admin panel: open the site with `?admin` in the address, for example `https://7s8.github.io/YLA-PROJECT/?admin`. Changes made there are saved only in that browser too.
- The AI assistant and reading grades from an uploaded file need the Claude version of the site. Here, the AI page points to the free AI models section instead.
- Events, news, mentors and opportunities start with sample entries, which are marked "sample".

## Files
- `index.html`: page layout and styles.
- `app.js`: the application.
- `i18n.js`: all texts in three languages.
- `standalone.js`: local storage for the GitHub version.
- `fonts/` and `fonts.css`: self-hosted fonts (Manrope, Playfair Display, Cormorant Garamond, Montserrat).
- `logo.png`, `logo-cream.png` and `favicon.png`: the YLA logo.
