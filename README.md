# CCCS 101 E-Portfolio

**Student:** Ramon James A. Bartilet
**Section:** BSCS-1B
**GitHub repository:** https://github.com/Kaiser-codes/cccs101-portfolio
**Live site:** https://kaiser-codes.github.io/cccs101-portfolio/

## Pages

- `index.html`: Home page matching the Figma landing layout with scrollable showcase sections and section jump links
- `about.html`: About Me profile, JPCS-CSPC and The NNHS Pencil / Ang Panulat affiliations, program details, and skills
- `projects.html`: Curated artifacts across computational thinking, systems/CLI, networking/security, and hackathon & personal builds (including the live Odysseus-2 game embed)
- `domains.html`: Computing in healthcare and disaster response, LLM analysis table, local flood advisory need, and sources
- `reflections.html`: Digital citizenship and growth reflections using the What? So What? Now What? model
- `contact.html`: Accessible contact form and external profile links

## Structure

```
cccs101-portfolio/
├── index.html
├── about.html
├── projects.html
├── domains.html
├── reflections.html
├── contact.html
├── README.md
├── .gitignore
├── css/
│   └── style.css
├── js/
│   └── theme.js
└── assets/
    ├── docs/
    ├── images/
    └── projects/
```

## Notes

- All styling lives in `css/style.css`; no inline styles or `<style>` blocks.
- Primary accent (`#ca0000`) is defined once in `:root` as `--color-primary` and referenced via `var(--color-primary)`.
- Section ids required by the rubric: `computational-thinking`, `systems-cli`, `networking-security`, `applied-fields`, `emerging-tech`, `local-needs`, `digital-citizenship`, `growth`.
- File and folder names are lowercase and hyphenated.
