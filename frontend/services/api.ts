
const API_BASE_URL = "http://127.0.0.1:8000";

export interface AndroidDevice {
  serial: string;
  state: string;
  authorized: boolean;
  model: string | null;
  product: string | null;
  device: string | null;
}

export interface CurrentDeviceResponse {
  connected: boolean;
  device: AndroidDevice | null;
}

export async function getCurrentDevice(): Promise<CurrentDeviceResponse> {
  const response = await fetch(`${API_BASE_URL}/api/devices/current`, {
    method: "GET",
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Failed to retrieve device information: ${response.status}`);
  }

  return response.json();
}
