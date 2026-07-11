from fastapi import APIRouter
from services.simulation_service import run_simulation

router = APIRouter()

@router.post("/")
def run_simulation_endpoint():
    return {"simulation": run_simulation()}
