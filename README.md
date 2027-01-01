# Eventora

Website for Eventora, an event management company in Calicut, Kerala. It covers weddings, engagements, birthdays, naming ceremonies, anniversaries and get-togethers, and turns a visitor's enquiry into a WhatsApp message or a form submission.

![Walkthrough of the Eventora website](docs/demo.gif)

## Features

- Four pages (home, weddings, celebrations, contact) plus a 404 page
- Responsive layout with a mobile menu that closes on Escape or navigation
- Contact form with inline validation that moves focus to the first error
- Enquiries open WhatsApp with the message filled in, or POST to an endpoint you choose
- Page titles and descriptions per route, `LocalBusiness` structured data, sitemap and robots file
- Skip link, labelled form errors and reduced-motion support

## Screenshots

| Home | Occasions |
| --- | --- |
| ![Home page](docs/screenshots/home.jpg) | ![Occasions section](docs/screenshots/occasions.jpg) |

| Weddings | Celebrations |
| --- | --- |
| ![Weddings page](docs/screenshots/weddings.jpg) | ![Celebrations page](docs/screenshots/celebrations.jpg) |

| Contact | Mobile |
| --- | --- |
| ![Contact page](docs/screenshots/contact.jpg) | <img src="docs/screenshots/mobile-home.jpg" alt="Home page on a phone" width="200"> <img src="docs/screenshots/mobile-menu.jpg" alt="Mobile menu" width="200"> |

## Built with

React 18, React Router 6, Vite 5 and plain CSS. There is no UI library and no backend.

## Run locally

You need Node.js 18 or newer.

```sh
git clone git@github.com:Moh-nihal/Eventora.git
cd Eventora
npm install
npm run dev
```

Open http://localhost:5180.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the site into `dist/` |
| `npm run preview` | Serve the built site locally |

## Contact form

With no setup, the form opens WhatsApp with the enquiry written out. To receive enquiries somewhere else, copy `.env.example` to `.env` and set:

```sh
VITE_FORM_ENDPOINT=https://your-form-endpoint
```

The form then sends the enquiry there as JSON. This value is included in the built site, so use a public form URL, never a secret key.

## Edit content

| To change | Edit |
| --- | --- |
| Phone, address, social links, menu | `src/data/site.js` |
| Services and what each package includes | `src/data/services.js` |
| The six occasions on the home page | `src/data/occasions.js` |
| Colours, fonts and spacing | the variables at the top of `src/styles/global.css` |
| Search engine business details | `index.html` |

## Project structure

```
design/           Page mockups and brand kit
docs/             README images
public/           Favicon, sitemap, robots.txt, Netlify redirects
src/
  components/     Header, footer, hero and shared sections
  data/           Site content
  hooks/          Page title and description
  pages/          One file per page
  styles/         Global stylesheet
```

## Deploy

Run `npm run build` and host `dist/` on any static host. `public/_redirects` already handles client-side routes on Netlify; other hosts need the same rule (send every path to `index.html`).

Before going live, replace `https://eventora.example` in `public/sitemap.xml` and `public/robots.txt` with the real domain, and add the Instagram and Facebook links in `src/data/site.js`.
