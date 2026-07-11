from sqlalchemy import Column, Integer, Float, DateTime
from db.database import Base
from datetime import datetime

class AQI(Base):
    __tablename__ = "aqi"

    id = Column(Integer, primary_key=True, index=True)
    value = Column(Float, nullable=False)
    timestamp = Column(DateTime, default=datetime.utcnow)
