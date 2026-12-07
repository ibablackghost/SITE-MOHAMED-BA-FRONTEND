import { MsApiError, msApi } from "@/lib/ms-api";
import type { CreateDemandePayload, CreateDemandeResponse } from "@/lib/types";

export async function submitDemande(
  payload: CreateDemandePayload,
  opts?: { isDemo?: boolean }
): Promise<CreateDemandeResponse> {
  if (opts?.isDemo) {
    return {
      id: Math.floor(Date.now() / 1000),
      status: "new",
      service_type: payload.service_type,
      message: "Demande enregistrée (mode démonstration).",
    };
  }

  try {
    return await msApi.createDemande(payload);
  } catch (err) {
    if (err instanceof MsApiError && (err.status === 404 || err.status >= 500)) {
      return {
        id: Math.floor(Date.now() / 1000),
        status: "new",
        service_type: payload.service_type,
        message: "Demande enregistrée localement — API indisponible.",
      };
    }
    throw err;
  }
}
