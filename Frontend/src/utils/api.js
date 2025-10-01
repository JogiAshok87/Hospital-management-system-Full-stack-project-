import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

// Authentication is handled via Authorization header, not cookies

// Auth
export const loginUser = (data) => axios.post(`${API_BASE}/auth/login`, data);

// Patients
export const getPatients = (params) => axios.get(`${API_BASE}/patients`, { params });
export const createPatient = (data) => axios.post(`${API_BASE}/patients`, data);
export const updatePatient = (id, data) => axios.put(`${API_BASE}/patients/${id}`, data);
export const deletePatient = (id) => axios.delete(`${API_BASE}/patients/${id}`);

// Bills
export const createBill = (data) => axios.post(`${API_BASE}/bills`, data);
export const getBill = (id) => axios.get(`${API_BASE}/bills/${id}`);
export const payBill = (id, data) => axios.put(`${API_BASE}/bills/${id}/pay`, data);

// Labs
export const uploadReport = (data) => axios.post(`${API_BASE}/labs/upload`, data);
export const getReports = (patientId) => axios.get(`${API_BASE}/labs/${patientId}`);

// Users
export const getUsers = () => axios.get(`${API_BASE}/users`);
export const createUser = (data) => axios.post(`${API_BASE}/users`, data);
export const updateUser = (id, data) => axios.put(`${API_BASE}/users/${id}`, data);
export const deleteUser = (id) => axios.delete(`${API_BASE}/users/${id}`);
