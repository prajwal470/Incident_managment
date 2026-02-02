from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from core.config import settings

from db.models import Base

engine = create_engine(settings.DATABASE_URL, pool_pre_ping=True)
Base.metadata.create_all(bind=engine)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
