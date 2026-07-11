import sys, os
sys.path.append(os.path.dirname(os.path.dirname(__file__)))

from db.database import engine, Base, SessionLocal
from models.aqi_model import AQI
from datetime import datetime, timedelta

Base.metadata.create_all(bind=engine)

db = SessionLocal()

# AQI values across thresholds (latest one is high to trigger alerts)
values = [210, 160, 120, 90, 50, 75, 130]
for i, val in enumerate(values):
    sample = AQI(value=val, timestamp=datetime.utcnow() - timedelta(days=i))
    db.add(sample)

db.commit()
db.close()

