
from pydantic import BaseModel


class SurfaceFlingerDevice(BaseModel):
    serial: str
    state: str
    authorized: bool
    model: str | None = None
    product: str | None = None
    device: str | None = None


class SurfaceFlingerCaptureResponse(BaseModel):
    success: bool
    device: SurfaceFlingerDevice
    command: list[str]
    started_at: str
    completed_at: str
    return_code: int
    stdout: str
    stderr: str
