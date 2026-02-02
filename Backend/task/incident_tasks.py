from core.celery_app import celery_app
from db.session import SessionLocal
from db.models import IncidentModel
from AI.summarizer import call_llm
from time import sleep

@celery_app.task(name="process_incident_summary")
def process_incident_summary(incident_id: int):
    db = SessionLocal()

    incident = db.query(IncidentModel).filter(IncidentModel.id == incident_id).first()

    if not incident:
        return

    incident.status = "PROCESSING"
    db.commit()
    # sleep(10)  # Simulate processing time
    summary = call_llm(
        # incident.title,
        incident.description
    )
    

    incident.summary = summary.get("summary", "Not able to generate summary.")
    incident.severity = summary.get("severity", "Unknown")
    incident.Category = summary.get("Category", "Unknown")

    # incident.llm_status = "COMPLETED"

    db.commit()
    db.close()