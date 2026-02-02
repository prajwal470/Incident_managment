const BASE_URL = "http://127.0.0.1:8000/api/v1";

export const API_URLS = {
  READ_ROOT: `${BASE_URL}/`,
  CREATE_INCIDENT: `${BASE_URL}/incidents`,
  LIST_INCIDENTS: `${BASE_URL}/incidents`,
  GET_INCIDENT: (id) => `${BASE_URL}/incidents/${id}`,
  UPDATE_STATUS: (id) => `${BASE_URL}/incidents/${id}/status`,
};
