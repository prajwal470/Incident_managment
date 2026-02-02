from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from core.celery_app import celery_app
from schemas.incident import Incident
from db.session import get_db
from services.incident_service import IncidentService
from AI.summarizer import call_llm
from task.incident_tasks import process_incident_summary

router = APIRouter()

@router.get("/")
def read_root():
    return {"message": "Hello World"}

@router.post("/incidents")
def create_incident(incident: Incident,db: Session = Depends(get_db),):
    
    service = IncidentService(db)
    incident_data = incident.model_dump()
    incident_data["status"] = "OPEN"
    incident_data["severity"] = "P2"


    incident_id = service.insert_incident(incident_data)
    incident_data["id"] = incident_id

    
    # Call the LLM to analyze the incident description
    # if "description" in incident_data:
    #     summary = call_llm(incident_data["description"])
    #     incident_data["summary"] = summary
    #     # Update the incident with the summary
    #     #quee
    


    process_incident_summary.delay(incident_id)
    
    return incident_data

@router.get("/incidents")
def list_incidents(
    severity: str | None = None,
    module: str | None = None,
    status: str | None = None,
    db: Session = Depends(get_db),
):
    service = IncidentService(db)

    filters = {"severity": severity, "module": module, "status": status}
    incidents = service.get_incidents(filters)
    return incidents

@router.get("/incidents/{incident_id}")
def get_incident(
    incident_id: int,
    db: Session = Depends(get_db),
):
    service = IncidentService(db)
    return service.get_incident_by_id(incident_id)

@router.patch("/incidents/{incident_id}/status")
def update_incident_status(
    incident_id: int,
    status: str,
    db: Session = Depends(get_db),
):
    service = IncidentService(db)
    service.update_incident_status(incident_id, status)
    return {"id": incident_id, "status": status}
