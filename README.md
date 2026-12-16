# My Portfolio

This is my portfolio website. It has three pages: Home, Projects, and About.

Live site: https://msayem22.github.io/Portfolio/

# Files

- index.html, projects.html, about.html: the three pages
- styles.css: the colors and layout
- script.js: the project filter and the form check

# Fonts and Colors

I used two Google Fonts: Poppins for headings and Inter for the main text. Every page uses the same navy, orange, and light gray-blue colors.

# Gestalt Principles

- Proximity: Each heading is close to its text, with more space between sections, so it is easy to see what goes together.
- Common region: Each section is in its own white card, so it looks like one group.
- Similarity: All the menu links look the same, so people know they work the same way.

# Responsive Layout

On a phone, the cards stack in one column. On bigger screens (768px and up), they sit side by side. At 1200px and up, my name and the menu go on opposite sides of the header. I checked 320px and 1200px in DevTools.

# JavaScript

1. Project filter Projects page: The buttons show or hide projects by type.
2. Form check (About page): The form will not send if a field is empty or the email looks wrong. It shows an error on the page and moves to the first mistake.

Both work with the keyboard (Tab, Enter, and Space).

# Accessibility Fixes

- I added a skip link so keyboard users can skip the menu.
- I put the menu in a list so screen readers can read it.
- I took out the "|" between menu links because screen readers read it out loud.
- I made my email and GitHub into real links.
- I gave every form field a label.
- I added an outline so keyboard users can see where they are.
- I marked wrong fields with aria-invalid and linked each one to its error message.
- Error messages start with the word "Error:" so color is not the only clue.
- The filter buttons use aria-pressed, and a message tells screen readers what changed.

# Color Contrast

I checked my colors with the WebAIM Contrast Checker. They all pass AA.

- Body text on the light background: 14.8:1
- White text on navy: 11.5:1
- Links on white: 6.7:1
- Red error text on white: 7.3:1
