# Gondwana Engineering — Company Website

Company website for **Gondwana Engineering Private Limited Company (PLC)**,
a Category I Highway and Bridge Consulting Firm in Addis Ababa, established
in 1998 as Gondwana Consulting Engineers and renamed Gondwana Engineering
in 2000. The site covers land survey and GIS, road and bridge design,
construction supervision, geotechnical investigation, pavement and materials
investigation, laboratory testing, water well drilling and workshop
production.

All company content and photographs come from the 21-page company profile
PDF supplied by the company, including the Design and Supervision,
Geotechnical and Laboratory departments, the workshop, head office and field
work. The only facts not from that PDF are the phone and fax numbers,
confirmed correct on 31 December 2026. Anything else not given in the
profile — including geotechnical project entries from an earlier brief that
are not in this PDF — is omitted rather than invented.

## Stack

- Frontend: React with Vite, React Router, Lucide React, plain CSS with CSS variables
- Backend: Node.js with Express (JavaScript ES modules), for the contact API
- Package manager: npm
- No Next.js, TypeScript, Tailwind CSS or database

## Project structure

```text
frontend/
  src/
    data/siteContent.js   # company content, departments, services, products
    data/projects.js      # road and railway assignments from the profile
    assets/               # company photographs and official logos
    pages/                # Home, About, Services, Projects, Products, Contact
    components/           # Header, Footer, shared UI
    styles.css            # plain CSS, CSS variables, responsive design
backend/
  src/
    index.js              # Express app, /api/health
    routes/contact.js     # POST /api/contact, GET /api/contact/status
    lib/validateContact.js
    lib/email.js          # email provider integration point
```

## Run locally

Frontend:

```bash
cd frontend
npm install
npm run dev
# http://localhost:5173
```

Production build:

```bash
cd frontend
npm run build
npm run preview
```

For Yegara hosting, build on a local computer and upload the **contents**
of `frontend/dist` into `public_html`, together with an `.htaccess` file
containing the React Router rewrite rules, so refreshing inner pages works.

Backend (only needed if the contact form is enabled):

```bash
cd backend
npm install
npm run dev
# http://localhost:5000/api/health
```

## Contact page and email

The company profile does not give a company email address, so the Contact
page shows the head office address, postal address, phone and fax numbers
(confirmed 31 December 2026) and does not offer a message form that cannot
deliver. Once the company provides an
email address and an email provider is configured on the backend
(`EMAIL_PROVIDER` and `sendContactEmail()` in `backend/src/lib/email.js`),
the form can be restored and wired to `POST /api/contact`.

## Still needed from the company before public launch

1. Current company email address.
2. Renewed ISO 9001 certificate, if the company wants to claim current
   certification — the certificate in the supplied profile expired on
   2020-10-03, so the site does not claim ISO certification.
3. Verified client testimonials with permission, if a testimonials section
   is wanted. None are shown at present.
4. Product prices and detailed specifications, if the workshop catalogue
   should publish them. None are shown at present.
5. Company slogan and social media links, if any.
6. Domain name and Yegara hosting plan/account for deployment.
7. Confirmation of whether turnover, ownership or contract values may be
   published. They are not published on the site.

## What is intentionally not claimed

This site does not invent company history, clients, certifications,
partnerships, contact details, awards or product specifications.
