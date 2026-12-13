
from datetime import datetime, timezone
import subprocess

from app.services.adb_service import ADB_PATH, get_connected_device


SURFACEFLINGER_TIMEOUT = 30


def capture_surfaceflinger():
    device = get_connected_device()

    command = [
        ADB_PATH,
        "-s",
        device["serial"],
        "shell",
        "dumpsys",
        "SurfaceFlinger"
    ]

    started_at = datetime.now(timezone.utc)

    try:
        result = subprocess.run(
            command,
            capture_output=True,
            text=True,
            timeout=SURFACEFLINGER_TIMEOUT,
            check=False
        )

    except FileNotFoundError:
        raise RuntimeError("ADB executable was not found")

    except subprocess.TimeoutExpired:
        raise RuntimeError(
            f"SurfaceFlinger capture timed out after "
            f"{SURFACEFLINGER_TIMEOUT} seconds"
        )

    completed_at = datetime.now(timezone.utc)

    return {
        "success": result.returncode == 0,
        "device": device,
        "command": command,
        "started_at": started_at.isoformat(),
        "completed_at": completed_at.isoformat(),
        "return_code": result.returncode,
        "stdout": result.stdout,
        "stderr": result.stderr
    }
