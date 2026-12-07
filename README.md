# Pandora’s Box website

Website files for pandorasboxchoir.org: the Flaxman + Redon design.
Hosted on GitHub Pages from the main branch, repository root.
Website: https://pandorasboxchoir.org/ (www redirects here).

Search indexing is disabled in the HTML until the remaining copy, programme
dates, and launch details have been reviewed.

The separate design workspace generates this folder with
`python tools/build_site_next.py --out site` from `mockups/flaxman-redon/`.
The mailing-list form is the EmailOctopus embed and the ticket page is the
Pandora’s Box Ludus embed, limited to events; both blocks live in
`tools/templates/flaxman-redon/` in that workspace. Sales and payment
authorization are managed in Ludus; the widget requires domain authorization.
The purchased Korinna webfont files and artwork retain their original rights;
this repository does not grant a separate licence to reuse them.
