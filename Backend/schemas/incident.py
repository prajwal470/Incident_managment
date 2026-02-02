from pydantic import BaseModel
from typing import Optional

class Incident(BaseModel):
    title: str
    description: str
    module: str
    severity: Optional[str] = None
    status: Optional[str] = None
    business_unit: Optional[str] = None
    environment: Optional[str] = None
    ERP_model: Optional[str] = None
    Category: Optional[str] = None
    summary: Optional[str] = None
    # steps_to_reproduce: Optional[str] = None
    # expected_result: Optional[str] = None
    # actual_result: Optional[str] = None 
    # assigned_to: Optional[str] = None
    # reported_by: Optional[str] = None