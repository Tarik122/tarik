# Tarik's desktop

A personal site that looks like an old desktop computer, with a record player, a light table, a filing cabinet and a cat in it.

Plain HTML, CSS and JavaScript. There's nothing to install or build: open `index.html` in a browser.

## Changing what it says

All the words, projects, photos and links are in `js/content.js`.

- **Projects:** add a card to `cards` in the Projects folder. Lower `blank` to show fewer empty cards.
- **Photos:** make a `photos` folder, put your scans in it, and replace a frame with `{ src: "photos/01.jpg", caption: "..." }`. The site makes the negative for you. Landscape photos fit best.
- **Email:** fill in `email` and the postcard's Send button starts working.
- **Links:** add them to `links` and they show up as label tape on the postcard.

Add `#records`, `#film`, `#folders`, `#post`, `#bin` or `#display` to the address to open the page with that window in front.

## Where things are

| File | What it does |
| --- | --- |
| `js/content.js` | The words, photos and links |
| `js/desk.js` | Windows, taskbar and what's inside each window |
| `js/pixels.js` | Wallpapers, icons and the cat |
| `js/film.js` | The drawn photos, negatives and loupe |
| `js/music.js` | The four records, played live by the browser |
| `css/style.css` | How it all looks |

## Putting it online

On GitHub: Settings, Pages, then choose the branch and the `/ (root)` folder.

## Fonts

Mynerve, Courier Prime and Caprasimo are under the SIL Open Font License. The pixel font is "MS Sans Serif" by lou on FontStruct (CC BY-SA 3.0), converted for [98.css](https://github.com/jdan/98.css). License texts are in `fonts/licenses`.
