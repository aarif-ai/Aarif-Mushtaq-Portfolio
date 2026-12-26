"""Make the public resume PDF (static/docs/Aarif_Mushtaq_Resume.pdf).

Usage (from the project folder, with the venv active):
    pip install -r requirements-dev.txt
    python scripts/make_resume_pdf.py

Prints templates/resume_pdf.html, filled in from content/resume.yaml, with
headless Chrome. The web page and the PDF share one source, so they can't
disagree. There is no phone number: this PDF is public.

Rerun it whenever content/resume.yaml changes, then check it is one page.
"""

from __future__ import annotations

import subprocess
import tempfile
from pathlib import Path

from make_og import ROOT, build, find_chrome

OUTPUT = ROOT / "static" / "docs" / "Aarif_Mushtaq_Resume.pdf"


def main() -> None:
    """Render the template, then print it to PDF."""
    html = build.make_environment().get_template("resume_pdf.html").render(**build.load_content())
    with tempfile.TemporaryDirectory() as tmp:
        page = Path(tmp) / "resume.html"
        page.write_text(html, encoding="utf-8")
        subprocess.run([
            find_chrome(), "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
            f"--user-data-dir={Path(tmp) / 'profile'}", f"--print-to-pdf={OUTPUT}", page.as_uri(),
        ], check=True, capture_output=True, timeout=120)
    print(f"wrote {OUTPUT.relative_to(ROOT).as_posix()}  {OUTPUT.stat().st_size / 1024:.0f} KB")


if __name__ == "__main__":
    main()
