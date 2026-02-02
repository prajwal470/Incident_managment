import axios from "axios";
import { API_URLS } from "./config";

export const getIncidents = (filters) => {
  return axios.get(API_URLS.LIST_INCIDENTS, { params: filters });
};

export const createIncident = (data) => {
  return axios.post(API_URLS.CREATE_INCIDENT, data);
};

export const updateIncident = (id, data) => {
  return axios.patch(API_URLS.GET_INCIDENT(id), data);
};

export const updateIncidentStatus = (id, status) => {
  return axios.patch(API_URLS.UPDATE_STATUS(id), null, {
    params: { status },
  });
};