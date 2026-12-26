# Aarif Mushtaq: portfolio

The code for my website: [aarif-mushtaq.netlify.app](https://aarif-mushtaq.netlify.app). It has my research, projects and resume.

There's no web framework. A Python script, `build.py`, reads the text from YAML files, puts it into Jinja2 templates and writes plain HTML to `dist/`. Netlify runs that script and publishes the folder. I keep the text separate from the templates so I can update a project without touching any HTML.

I built it with Claude Code.

## Folders

| Path | What's in it |
|---|---|
| `content/` | All the text on the site, as YAML |
| `templates/` | Jinja2 page templates |
| `static/` | CSS, JavaScript, fonts, images, diagrams and PDFs |
| `scripts/` | Tools I run by hand when the resume or photo changes |
| `build.py` | Builds the site into `dist/` |

## Run it

On Windows:

```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python build.py
python -m http.server 8000 --directory dist
```

Then open http://localhost:8000.

## Scripts

These need `pip install -r requirements-dev.txt`. Run `python build.py` again afterwards.

| Script | Run it when | What it does |
|---|---|---|
| `scripts/make_public_resume.py` | the resume PDF changes | Makes a copy of the resume without my phone number, then checks that the number is gone |
| `scripts/make_icons.py` | the photo changes | Makes the header photo and favicons |
| `scripts/make_og.py` | my name, photo or headline changes | Makes the image shown when the site is shared. Needs Chrome, Edge or Chromium |

The first two read original files that are kept out of Git, so they only run on my laptop.

The rules for editing the site are in [CLAUDE.md](CLAUDE.md), and the original build plan is in [BUILD_STEPS.md](BUILD_STEPS.md).
