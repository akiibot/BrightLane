# Brightlane Creative website

A responsive, dependency-free one-page website for Brightlane Creative. The site uses the supplied light logo lockup and the official Ink Black, Olive Green, Amber Gold and Parchment palette.

## Run locally

On macOS, double-click start-site.command and leave the Terminal window open. Then open:

    http://127.0.0.1:4173

You can also run the same server manually from this folder:

    python3 -m http.server 4173 --bind 127.0.0.1

If the browser says localhost refused to connect, the server is not running. Start it again and use port 4173.

Open this address in a browser running on the same Mac. ChatGPT's embedded browser has its own localhost, so it cannot reach a server running on your Mac.

## Before launch

- Set company.siteUrl in site-config.js to the production origin. This fills the canonical URL and absolute Open Graph image URL in the rendered page. Also set the og:image value in index.html to that absolute URL so social crawlers that do not run page JavaScript can read it.
- Configure company.contactEndpoint in site-config.js with a production form endpoint that accepts a JSON POST containing name, email, company, service, budget and message. With no endpoint configured, the form validates but deliberately reports that the enquiry was not sent.
- Add confirmed social profile URLs to company.socialLinks. The footer currently says that profiles are coming soon because none were supplied.
- Add an absolute sitemap URL to robots.txt and a production URL to sitemap.xml after the domain is known.
- The Google Fonts link requests Fraunces and Inter; the page has Georgia and Arial fallbacks.

The projects in the work section are labelled fictional concept studies. They are demonstrations and do not describe real clients or results.
