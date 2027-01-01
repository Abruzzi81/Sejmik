import { apiRequest } from "./api";

export function getMops() {
    return apiRequest("/mops");
}

export function getMopById(id) {
    return apiRequest(`/mops/${id}`);
}