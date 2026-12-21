# RoboJung website

Open `index.html` in a browser to see the site. To edit, open this whole folder in VS Code
(File > Open Folder). For live preview, install the "Live Server" extension, right-click
`index.html` and choose "Open with Live Server".

## Where to change things

| I want to change...                          | Edit this file                     |
|----------------------------------------------|------------------------------------|
| Phone, WhatsApp, email, YouTube, menu        | `js/config.js`                     |
| How ALL images look (round, square, shadow)  | `js/config.js` (`imageStyle`) and `css/style.css` (IMAGE STYLE block) |
| Colours and fonts                            | `css/style.css` (top, `:root`)     |
| Store products, prices, stock                | `js/products.js`                   |
| Text on a page                               | that page's `.html` file           |

## Changing images

Every photo has a placeholder in the `images` folder. Save your own photo with the **same
file name** (for example `images/classes/young-makers.jpg`) and it replaces the placeholder.
Use `.jpg` for photos. If you use a different name or type (like `.png`), also change the
name in the HTML or in `js/products.js`.

Tips: keep photos under about 300 KB each (resize them first, for example at squoosh.app),
and use landscape photos roughly 4:3 for best results.

## Changing image style

In `js/config.js` set `imageStyle` to one of: `rounded`, `soft`, `sharp`, `circle`, `polaroid`.
For finer control, edit the variables under "IMAGE STYLE" in `css/style.css`:
corner roundness, shape (aspect ratio), border, shadow, colour filter, hover zoom.

## Adding a product

Open `js/products.js`, copy one `{ ... },` block, paste it below, and change the values.
Set `price: null` to show "Ask for price", or a number like `price: 1499`.

## Adding a class or project card

Copy one `<article class="card"> ... </article>` block inside the page, change the text and photo.

## Putting it online (free)

Upload the whole folder to Cloudflare Pages, Netlify (drag and drop) or GitHub Pages, then
connect robojung.com in the host's custom domain settings.
