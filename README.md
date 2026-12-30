# Tarik Bećarević

My website and online CV, set up like a Windows 98 desktop. Two pages:

- `index.html`: the desktop, with my CV, contact sheets of film photos, a filing cabinet of projects, the front page of Druga perspektiva, a media player, a record player and a postcard.
- `2026.html`: Keepers 2026, my favourite records, albums, articles and artists of the year.

It is plain HTML, CSS and JavaScript. There is nothing to install or build: open `index.html` in a browser, or turn on GitHub Pages for this repository.

## Changing things

| What | Where |
| --- | --- |
| The CV | `index.html`, the block marked "The CV" |
| Folders, photo captions, links, email | `js/content.js` |
| Keepers 2026 and the record player | `js/favourites.js` |
| Photos | `photos/`: `1.jpg` (1500 px) and `1-small.jpg` (600 px), and so on |
| Photo titles, and which photo goes on which contact sheet | `photos` and `sheets` in `js/content.js` |
| Front page | Updates itself from drugaperspektiva.org. `js/stories.js` and `front/` are the copy it shows first, or when that site can't be reached |
| Videos | `clips` in `js/content.js`. A clip called `nettles` plays `video/nettles.mp4` and starts from the picture `video/nettles.jpg` |
| Wallpapers | `photos/wall/`, dithered from four of the photos |

Links in `js/content.js` are written `[words](https://address)`. `[words](film)` opens a window; the windows are `cv`, `film`, `folders`, `front`, `player`, `records`, `post`, `bin` and `display`. The name of a clip, such as `nettles`, opens the player with that clip. Adding `#film` to the address opens that window too.

The Print button prints the CV on one page.

## Songs and covers

Covers are in `covers/`, 600 px square, and belong to the artists and labels. The 30-second previews load from Apple Music when a visitor plays a record; a song with `preview: null` has no sound.

## Fonts

- Pixel font: "MS Sans Serif" by lou, CC BY-SA 3.0, with č ć đ š ž added here
- Typewriter: Courier Prime, SIL Open Font License

The licenses are in `fonts/licenses/`.
