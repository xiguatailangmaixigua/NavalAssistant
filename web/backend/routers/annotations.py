"""Annotation CRUD endpoints."""
from fastapi import APIRouter, HTTPException, Query
from typing import Optional
from datetime import datetime
import uuid

import store
from models import (
    Annotation,
    AnnotationCreate,
    AnnotationUpdate,
    AnnotationListResponse,
)

router = APIRouter(prefix="/api/annotations", tags=["annotations"])


def _dict_to_annotation(d: dict) -> Annotation:
    return Annotation(**d)


@router.get("", response_model=AnnotationListResponse)
async def list_annotations(
    report_path: Optional[str] = Query(None, description="Filter by report path"),
    tag: Optional[str] = Query(None, description="Filter by tag"),
):
    """List annotations with optional filters."""
    if report_path:
        raw = store.list_by_report(report_path)
    else:
        raw = store.list_all()

    # Apply tag filter
    if tag:
        raw = [a for a in raw if tag in a.get("tags", [])]

    # Sort: by offset if filtering by report, otherwise by created_at desc
    if report_path:
        raw.sort(key=lambda a: a.get("anchor_offset", 0))
    else:
        raw.sort(key=lambda a: a.get("created_at", ""), reverse=True)

    annotations = [_dict_to_annotation(a) for a in raw]
    return AnnotationListResponse(annotations=annotations)


@router.post("", response_model=Annotation)
async def create_annotation(data: AnnotationCreate):
    """Create a new annotation."""
    now = datetime.utcnow().isoformat()

    record = {
        "id": str(uuid.uuid4()),
        "report_path": data.report_path,
        "highlighted_text": data.highlighted_text,
        "note": data.note,
        "anchor_prefix": data.anchor_prefix,
        "anchor_suffix": data.anchor_suffix,
        "anchor_offset": data.anchor_offset,
        "color": data.color,
        "tags": data.tags,
        "created_at": now,
        "updated_at": now,
    }

    store.create(record)
    return _dict_to_annotation(record)


@router.patch("/{annotation_id}", response_model=Annotation)
async def update_annotation(annotation_id: str, data: AnnotationUpdate):
    """Update an existing annotation."""
    updates = {}
    if data.note is not None:
        updates["note"] = data.note
    if data.color is not None:
        updates["color"] = data.color
    if data.tags is not None:
        updates["tags"] = data.tags

    if not updates:
        raise HTTPException(status_code=400, detail="No fields to update")

    updates["updated_at"] = datetime.utcnow().isoformat()

    result = store.update(annotation_id, updates)
    if not result:
        raise HTTPException(status_code=404, detail="Annotation not found")

    return _dict_to_annotation(result)


@router.delete("/{annotation_id}")
async def delete_annotation(annotation_id: str):
    """Delete an annotation."""
    if not store.delete(annotation_id):
        raise HTTPException(status_code=404, detail="Annotation not found")

    return {"status": "deleted", "id": annotation_id}
