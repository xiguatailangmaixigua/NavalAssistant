"""Path configuration for the backend."""
from pathlib import Path

# Base directories
BACKEND_DIR = Path(__file__).parent
WEB_DIR = BACKEND_DIR.parent
PROJECT_ROOT = WEB_DIR.parent

# Reports directory (relative to project root)
REPORTS_DIR = PROJECT_ROOT / "reports"

# Annotations directory (JSON files, mirrors reports structure)
ANNOTATIONS_DIR = WEB_DIR / "data" / "annotations"
