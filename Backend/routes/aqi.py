from fastapi import APIRouter
from db.database import get_db
from services.recommendation_service import generate_recommendations

router = APIRouter(prefix="/aqi", tags=["AQI"])

@router.get("/current")
def get_current_aqi():
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT district, aqi, population_at_risk FROM aqi_records LIMIT 1")
    row = cursor.fetchone()
    conn.close()
    return {
        "district": row[0],
        "aqi": row[1],
        "population_at_risk": row[2]
    }

@router.get("/analysis")
def get_aqi_analysis():
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT aqi FROM aqi_records LIMIT 1")
    row = cursor.fetchone()
    conn.close()
    return calculate_sources(row[0])

@router.get("/recommendations")
def get_recommendations():
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT aqi FROM aqi_records LIMIT 1")
    row = cursor.fetchone()
    conn.close()
    return generate_recommendations(row[0])
