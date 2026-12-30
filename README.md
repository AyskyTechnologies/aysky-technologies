# Aysky Technologies Website

A responsive Next.js homepage for Aysky Technologies, using a navy, white and gold visual identity.

## Included
- Responsive homepage and mobile navigation
- About, six service areas, company approach and contact sections
- Contact enquiry form that opens WhatsApp with a pre-filled message
- SEO metadata and Vercel-ready Next.js structure

## Run locally
1. Install Node.js (LTS).
2. Extract this folder and open it in a terminal.
3. Run `npm install`.
4. Copy `.env.example` to `.env.local`.
5. Replace `NEXT_PUBLIC_WHATSAPP_NUMBER` with your WhatsApp number, including country code and without `+` or spaces.
6. Run `npm run dev` and open http://localhost:3000.

## Deploy to Vercel
1. Push the project folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the detected framework as Next.js.
4. Add the environment variable `NEXT_PUBLIC_WHATSAPP_NUMBER` in Project Settings → Environment Variables.
5. Deploy.

## Before launch
The WhatsApp number and email have been set to the contact details supplied for Aysky Technologies. Add the official logo, real project photos, social links, business address and any service-specific details. The enquiry form currently routes to WhatsApp; it does not store submissions in a database.


## Google Search setup

This project includes SEO page metadata, an indexable robots.txt route, a sitemap.xml route, and Organization structured data. After deployment, set `NEXT_PUBLIC_SITE_URL` in Vercel to the exact public URL of the website (for example, your final `.vercel.app` URL or custom domain), then redeploy.

Submit `https://YOUR-DOMAIN/sitemap.xml` in Google Search Console and request indexing for the homepage. Google decides when and whether a page is indexed; submission does not guarantee immediate inclusion or ranking.
