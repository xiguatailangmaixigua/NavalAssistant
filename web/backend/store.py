"""File-based annotation storage.

Each report gets a JSON file at:
  web/data/annotations/{report_path}.json

The JSON file contains a list of annotation objects.
Human-readable, git-friendly, easy for AI retrieval.
"""
import json
from pathlib import Path
from config import ANNOTATIONS_DIR
from models import Annotation


def _json_path(report_path: str) -> Path:
    """Get the JSON file path for a report's annotations."""
    # e.g. "daily_briefings/Morning_Report_2026-02-03.md" →
    #      "web/data/annotations/daily_briefings/Morning_Report_2026-02-03.md.json"
    return ANNOTATIONS_DIR / f"{report_path}.json"


def _read_file(path: Path) -> list[dict]:
    """Read annotations from a JSON file."""
    if not path.exists():
        return []
    return json.loads(path.read_text(encoding="utf-8"))


def _write_file(path: Path, data: list[dict]) -> None:
    """Write annotations to a JSON file."""
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(
        json.dumps(data, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )


def list_by_report(report_path: str) -> list[dict]:
    """Get all annotations for a specific report."""
    return _read_file(_json_path(report_path))


def list_all() -> list[dict]:
    """Get all annotations across all reports."""
    if not ANNOTATIONS_DIR.exists():
        return []

    results = []
    for json_file in ANNOTATIONS_DIR.rglob("*.json"):
        results.extend(_read_file(json_file))

    # Sort by created_at descending
    results.sort(key=lambda a: a.get("created_at", ""), reverse=True)
    return results


def get_by_id(annotation_id: str) -> dict | None:
    """Find a single annotation by ID across all files."""
    if not ANNOTATIONS_DIR.exists():
        return None

    for json_file in ANNOTATIONS_DIR.rglob("*.json"):
        for ann in _read_file(json_file):
            if ann["id"] == annotation_id:
                return ann
    return None


def create(annotation: dict) -> dict:
    """Add an annotation to its report's JSON file."""
    path = _json_path(annotation["report_path"])
    data = _read_file(path)
    data.append(annotation)
    _write_file(path, data)
    return annotation


def update(annotation_id: str, updates: dict) -> dict | None:
    """Update an annotation in place. Returns updated record or None."""
    if not ANNOTATIONS_DIR.exists():
        return None

    for json_file in ANNOTATIONS_DIR.rglob("*.json"):
        data = _read_file(json_file)
        for i, ann in enumerate(data):
            if ann["id"] == annotation_id:
                ann.update(updates)
                data[i] = ann
                _write_file(json_file, data)
                return ann
    return None


def delete(annotation_id: str) -> bool:
    """Delete an annotation. Returns True if found and deleted."""
    if not ANNOTATIONS_DIR.exists():
        return False

    for json_file in ANNOTATIONS_DIR.rglob("*.json"):
        data = _read_file(json_file)
        new_data = [a for a in data if a["id"] != annotation_id]
        if len(new_data) < len(data):
            _write_file(json_file, new_data)
            return True
    return False
