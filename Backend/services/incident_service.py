from sqlalchemy.orm import Session
from db.models import IncidentModel


class IncidentService:
    def __init__(self, db: Session):
        self.db = db

    def insert_incident(self, data: dict) -> int:
        new_incident = IncidentModel(**data)

        self.db.add(new_incident)
        self.db.commit()
        self.db.refresh(new_incident)

        return new_incident.id

    def get_incidents(self, filters: dict):
        query = self.db.query(IncidentModel)

        if filters.get("severity"):
            query = query.filter(
                IncidentModel.severity == filters["severity"]
            )

        if filters.get("module"):
            query = query.filter(
                IncidentModel.module == filters["module"]
            )

        if filters.get("status"):
            query = query.filter(
                IncidentModel.status == filters["status"]
            )

        if filters.get("business_unit"):
            query = query.filter(
                IncidentModel.business_unit == filters["business_unit"]
            )

        if filters.get("environment"):
            query = query.filter(
                IncidentModel.environment == filters["environment"]
            )
        
        if filters.get("ERP_model"):
            query = query.filter(
                IncidentModel.ERP_model == filters["ERP_model"]
            )

        if filters.get("Category"):
            query = query.filter(
                IncidentModel.Category == filters["Category"]
            )
            

        return query.all()

    def get_incident_by_id(self, incident_id: int):
        return (
            self.db.query(IncidentModel)
            .filter(IncidentModel.id == incident_id)
            .first()
        )

    def update_incident_status(self, incident_id: int, status: str):
        incident = (
            self.db.query(IncidentModel)
            .filter(IncidentModel.id == incident_id)
            .first()
        )

        if incident:
            incident.status = status
            self.db.commit()