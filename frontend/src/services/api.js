const API_URL = "/api";

export async function apiRequest(endpoint) {
    const response = await fetch(`${API_URL}${endpoint}`);

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.error?.message || "Something went wrong"
        );
    }

    return result;
}