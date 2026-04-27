import axios from 'axios';

const API = axios.create({
  baseURL: 'https://n5ndnrzm85.execute-api.ap-south-1.amazonaws.com/prod',
});

export const getSuppliers     = () => API.get('/suppliers');
export const getSupplierScore = (id) => API.get(`/supplier/${id}/score`);
export const getSupplier      = (id) => API.get(`/supplier/${id}`);
export const postEvent        = (data) => API.post('/event', data);
export const postSupplier     = (data) => API.post('/supplier', data);
