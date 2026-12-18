# Woodford Golf Club website

The club's public website, hosted free on GitHub Pages. It is plain HTML, CSS and JavaScript: there is no build step, and every change saved to the `main` branch goes live in about a minute.

The design started life as a Webflow project and was exported from there. Webflow is no longer needed to run or edit it.

## Editing a page

1. Open the page's `.html` file on github.com (for example `memberships.html` for prices).
2. Click the pencil icon, change the text, and click **Commit changes**.
3. Check the live site a minute later. Every earlier version is kept in the history, so a mistake can be undone.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `the-course.html` | The Course |
| `memberships.html` | Membership and prices |
| `visitors.html` | Visitors and green fees |
| `societies-corporate.html` | Societies and corporate golf |
| `venue-hire.html` | Function room hire |
| `about.html`, `club-history.html`, `seniors-section.html`, `womens-golf.html` | About the club |
| `contact-us.html` | Contact |
| `privacy-policy.html`, `terms-conditions.html` | Legal |
| `404.html` | Shown for broken links |

`membership.html`, `green-fees.html`, `functions.html` and `contact.html` only redirect, so links to the old Netlify site's addresses keep working.

## Other files

- `css/`, `js/`: styling and behaviour (menus, animations). `js/jquery-3.5.1.min.js` is a local copy so the site doesn't depend on Webflow's servers.
- `images/`, `videos/`, `documents/`: photos, the homepage video and its animation.
- `sitemap.xml`, `robots.txt`: for search engines. Add any new page to `sitemap.xml`.
