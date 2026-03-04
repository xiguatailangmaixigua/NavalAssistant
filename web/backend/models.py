"""Pydantic schemas for API request/response models."""
from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime


class ReportInfo(BaseModel):
    """Report metadata."""
    path: str
    name: str
    modified_at: str
    category: str  # daily_briefings, x, tactical, web3, etc.


class ReportListResponse(BaseModel):
    """Response for report listing."""
    reports: list[ReportInfo]


class ReportContentResponse(BaseModel):
    """Response for report content."""
    path: str
    content: str


class AnnotationBase(BaseModel):
    """Base annotation fields."""
    report_path: str
    highlighted_text: str
    note: str = ""
    anchor_prefix: str
    anchor_suffix: str
    anchor_offset: int
    color: str = "yellow"
    tags: list[str] = Field(default_factory=list)


class AnnotationCreate(AnnotationBase):
    """Schema for creating an annotation."""
    pass


class AnnotationUpdate(BaseModel):
    """Schema for updating an annotation."""
    note: Optional[str] = None
    color: Optional[str] = None
    tags: Optional[list[str]] = None


class Annotation(AnnotationBase):
    """Full annotation with metadata."""
    id: str
    created_at: str
    updated_at: str


class AnnotationListResponse(BaseModel):
    """Response for annotation listing."""
    annotations: list[Annotation]
