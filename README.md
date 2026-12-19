# Nidhi Nikam | Portfolio

Personal portfolio built around one idea: **what I bring to the table**. The round table is the navigation. Each plate opens a section: about, skills, work, method, contact.

## Built with

- HTML, CSS and vanilla JavaScript
- Instrument Serif + Inter
- CSS custom properties for colour themes
- Native dialog for project previews

## Features

- Circular, scroll-driven section navigation
- Keyboard navigation with left/right arrow keys
- Simple stacked view for a more conventional reading experience
- Manual light/dark theme switch, with system theme as the default
- Project filters for development, analytics and database work
- Project preview dialogs
- Copy-email interaction when an email is configured
- Responsive mobile layout
- Reduced-motion support and visible keyboard focus states
- Custom 404 page

## Configure before publishing

Open `script.js` and update the `CONFIG` object:

```js
var CONFIG={
  email:'your-email@example.com',
  linkedin:'https://www.linkedin.com/in/your-profile/',
  github:'https://github.com/your-username',
  resume:'resume.pdf',
  photo:''
};
```

Add a real screenshot and real repository/demo links to each project card using its `data-img`, `data-gh` and `data-demo` attributes in `index.html`. Keep claims aligned with what is implemented and publicly viewable. Add `resume.pdf` if using that path.

## Run locally

Open `index.html` in a browser, or use VS Code Live Server. No build step or package installation required.

## Notes

Project previews show the written details until you add screenshots. Contact details, profile URLs, repo links and screenshots are left blank on purpose. Add your own.
