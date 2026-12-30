# Portfolio checkup

Funds can look different and still hold the same companies. This tool takes a list of investments and shows:

- how much of every dollar goes into the eight biggest companies, added up across every fund
- the mix by industry and country
- how the mix would have done in 2008, early 2020 and 2022
- what the fees cost, per year and over 25 years
- the same numbers for one simple all-in-one fund, side by side

You can enter your own investments or open one of three made-up examples, and download a one-page PDF report. The new grad example comes with a written recommendation.

## Files

- `index.html`: the page, the calculations and the PDF report
- `data.js`: fund and stock figures, and the example clients
- `jspdf.umd.min.js`: [jsPDF](https://github.com/parallax/jsPDF) 2.5.2 (MIT licence), which draws the PDF

No build step. Open `index.html` in a browser.

## The numbers

The figures were entered by hand from published fund documents, mostly from November and December 2026, and do not update on their own. Where a fund's own past return was not available, a market index stands in for it and is marked with a star. The method, approximations and sources are at the bottom of the page.

For learning only. Not investment advice.
