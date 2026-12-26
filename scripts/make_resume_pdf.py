"""Make the public resume PDF (static/docs/Aarif_Mushtaq_Resume.pdf).

Usage (from the project folder, with the venv active):
    pip install -r requirements-dev.txt
    python scripts/make_resume_pdf.py

Prints templates/resume_pdf.html, filled in from content/resume.yaml, with
headless Chrome. The web page and the PDF share one source, so they can't
disagree. The public PDF has no phone number.

For job applications, make a copy with your phone number. Pass the number on
the command line; never write it in a file here, because this repo is public:
    python scripts/make_resume_pdf.py --phone "+91 ..."
That copy goes to static/docs/originals/, which Git ignores.

Rerun it whenever content/resume.yaml changes, then check it is one page.
"""

from __future__ import annotations

import argparse
import subprocess
import tempfile
from pathlib import Path

from make_og import ROOT, build, find_chrome

DOCS = ROOT / "static" / "docs"
PUBLIC_PDF = DOCS / "Aarif_Mushtaq_Resume.pdf"
PRIVATE_PDF = DOCS / "originals" / "Aarif_Mushtaq_Resume_with_phone.pdf"


def main() -> None:
    """Render the template, then print it to PDF."""
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--phone", default="", help="phone number for the private copy")
    phone = parser.parse_args().phone
    output = PRIVATE_PDF if phone else PUBLIC_PDF
    output.parent.mkdir(exist_ok=True)

    html = build.make_environment().get_template("resume_pdf.html").render(
        **build.load_content(), phone=phone)
    with tempfile.TemporaryDirectory() as tmp:
        page = Path(tmp) / "resume.html"
        page.write_text(html, encoding="utf-8")
        subprocess.run([
            find_chrome(), "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
            f"--user-data-dir={Path(tmp) / 'profile'}", f"--print-to-pdf={output}", page.as_uri(),
        ], check=True, capture_output=True, timeout=120)
    print(f"wrote {output.relative_to(ROOT).as_posix()}  {output.stat().st_size / 1024:.0f} KB")


if __name__ == "__main__":
    main()
