import { apiRequest } from "./api";

export function getParties() {
    return apiRequest("/parties");
}

export function getPartyById(id) {
    return apiRequest(`/parties/${id}`);
}