"""Report listing and content reading endpoints."""
from fastapi import APIRouter, HTTPException
from pathlib import Path
from datetime import datetime
from urllib.parse import unquote

from config import REPORTS_DIR
from models import ReportInfo, ReportListResponse, ReportContentResponse

router = APIRouter(prefix="/api/reports", tags=["reports"])


def get_category(path: Path) -> str:
    """Determine report category from path."""
    rel_path = path.relative_to(REPORTS_DIR)
    parts = rel_path.parts
    if len(parts) > 1:
        return parts[0]
    return "uncategorized"


def scan_reports() -> list[ReportInfo]:
    """Recursively scan reports directory for markdown files."""
    reports = []

    if not REPORTS_DIR.exists():
        return reports

    for md_file in REPORTS_DIR.rglob("*.md"):
        rel_path = md_file.relative_to(REPORTS_DIR)
        stat = md_file.stat()

        reports.append(ReportInfo(
            path=str(rel_path),
            name=md_file.stem,
            modified_at=datetime.fromtimestamp(stat.st_mtime).isoformat(),
            category=get_category(md_file)
        ))

    # Sort by modified time, newest first
    reports.sort(key=lambda r: r.modified_at, reverse=True)
    return reports


@router.get("", response_model=ReportListResponse)
async def list_reports():
    """List all available reports."""
    reports = scan_reports()
    return ReportListResponse(reports=reports)


@router.get("/{path:path}", response_model=ReportContentResponse)
async def get_report(path: str):
    """Read report content by path."""
    # Handle double-encoded Unicode paths (e.g. %E5%B7%A5 for Chinese chars)
    path = unquote(path)
    file_path = REPORTS_DIR / path

    # Security: ensure path doesn't escape reports directory
    try:
        file_path = file_path.resolve()
        REPORTS_DIR.resolve()
        if not str(file_path).startswith(str(REPORTS_DIR.resolve())):
            raise HTTPException(status_code=403, detail="Access denied")
    except Exception:
        raise HTTPException(status_code=403, detail="Invalid path")

    if not file_path.exists():
        raise HTTPException(status_code=404, detail="Report not found")

    if not file_path.suffix == ".md":
        raise HTTPException(status_code=400, detail="Only markdown files are supported")

    content = file_path.read_text(encoding="utf-8")
    return ReportContentResponse(path=path, content=content)
