from sqlalchemy import Column, Integer, String, Text
from sqlalchemy.ext.declarative import declarative_base

Base = declarative_base()


class IncidentModel(Base):
    __tablename__ = "incidents"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    description = Column(Text, nullable=False)
    module = Column(String(100), nullable=False)
    severity = Column(String(10), nullable=False)
    status = Column(String(20), nullable=False)
    business_unit = Column(String(100), nullable=True)
    environment = Column(String(100), nullable=True)
    ERP_model = Column(String(100), nullable=True)
    Category = Column(String(100), nullable=True)
    summary = Column(Text, nullable=True)
    