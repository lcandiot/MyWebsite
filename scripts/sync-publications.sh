#!/bin/sh
# Builds the website version of the publication list from the CV repo and copies it into the site.
# The website version (\websiteversion defined) leaves out the in-review section and the phone number.
# Run locally with `npm run sync:publications`, then commit the PDF: the GitHub build cannot see the CV repo.
set -e

cv=../../CVs-and-applications/publications

latexmk -lualatex -cd -jobname=PublicationList_web -usepretex='\def\websiteversion{}' "$cv/publications.tex"
cp "$cv/PublicationList_web.pdf" docs/public/files/PublicationList_LGC.pdf
echo "Synced: docs/public/files/PublicationList_LGC.pdf"
