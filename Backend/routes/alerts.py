from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from db.database import get_db
from models.aqi_model import AQI
from services.analysis_service import generate_alerts

router = APIRouter()

@router.get("/")
def get_alerts(db: Session = Depends(get_db)):
    records = db.query(AQI).all()
    if not records:
        return {"alerts": ["No AQI data available"]}
    
    alerts = []
    for rec in records:
        alerts.extend(generate_alerts(rec.value))
    
    # Remove duplicates if multiple records trigger same alert
    alerts = list(set(alerts))
    return {"alerts": alerts}
