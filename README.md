# Save It — Bookmark Manager

A responsive bookmark manager built with HTML, CSS, and vanilla JavaScript. Save It helps you save, organize, search, and revisit useful websites from one clean interface.

## Live Demo

Try Save It in your browser: **[Open Save It](https://mohamed-mahmoud-coder.github.io/Save-It-Bookmark-Manager/)**

## Screenshots

### Desktop — Dark Mode
![Save It desktop dark mode](screenshots/desktop-dark.webp)

### Desktop — Light Mode
![Save It desktop light mode](screenshots/desktop-light.webp)

### Mobile — Dark Mode
![Save It mobile dark mode](screenshots/mobile-dark.webp)

### Mobile Layout
![Save It mobile layout](screenshots/mobile-view.webp)

## Features

- Add bookmarks with a title, URL, category, and optional favorite status.
- Edit saved bookmarks.
- Search bookmarks by title.
- Filter bookmarks by category.
- Mark bookmarks as favorites.
- Move bookmarks to Trash, restore them, or delete them permanently.
- Switch between light and dark themes.
- Responsive interface for desktop, tablet, and mobile screens.
- Display website favicons on bookmark cards.
- Quick Stats for bookmark counts.
- Toast notifications for user actions.
- Save bookmark data in browser `localStorage`.

## Built With

- HTML5
- CSS3
- Vanilla JavaScript
- Font Awesome
- Google Fonts (Inter)

## Getting Started

Save It is a front-end project and does not require a backend or package installation.

1. Clone the repository:

   ```bash
   git clone https://github.com/mohamed-mahmoud-coder/Save-It-Bookmark-Manager.git
   ```

2. Open the project folder:

   ```bash
   cd Save-It-Bookmark-Manager
   ```

3. Open `index.html` in your browser.

## Project Structure

```text
Save-It-Bookmark-Manager/
├── assets/
├── screenshots/
│   ├── desktop-dark.webp
│   ├── desktop-light.webp
│   ├── mobile-dark.webp
│   └── mobile-view.webp
├── index.html
├── index.css
├── index.js
└── README.md
```

## Data Storage

Bookmarks are stored in the browser's `localStorage`. Data stays in the browser where it was created and is not automatically synchronized across devices or browsers. Clearing the browser's site data may remove saved bookmarks.

## Usage

1. Open `index.html` in a browser.
2. Select **Add Bookmark**.
3. Enter a title, valid URL, and category.
4. Optionally mark the bookmark as a favorite.
5. Use search and category filters to find saved links.
6. Use the card actions to open, edit, favorite, or move a bookmark to Trash.
7. Restore items from Trash or delete them permanently.

## Author

**Mohamed Mahmoud**  
GitHub: [@mohamed-mahmoud-coder](https://github.com/mohamed-mahmoud-coder)

---

Built as a front-end portfolio project to practice HTML, CSS, JavaScript, DOM manipulation, and browser storage.
