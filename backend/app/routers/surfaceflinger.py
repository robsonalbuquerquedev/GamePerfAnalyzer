
from fastapi import APIRouter, HTTPException

from app.models.surfaceflinger import SurfaceFlingerCaptureResponse
from app.services.surfaceflinger_service import capture_surfaceflinger


router = APIRouter(
    prefix="/api/capture",
    tags=["Capture"]
)


@router.get(
    "/surfaceflinger",
    response_model=SurfaceFlingerCaptureResponse
)
def get_surfaceflinger_capture():
    try:
        return capture_surfaceflinger()

    except RuntimeError as error:
        raise HTTPException(
            status_code=503,
            detail=str(error)
        )
