import axios from "axios";

const API_URL = "http://localhost:8080/api";

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const korisnikApi = {
  getAll: () => api.get("/korisnici"),
  getById: (id) => api.get(`/korisnici/${id}`),
  save: (korisnik) => api.post("/korisnici", korisnik),
  update: (id, korisnik) => api.put(`/korisnici/${id}`, korisnik),
  delete: (id) => api.delete(`/korisnici/${id}`),
};

export const radnjaApi = {
  getAll: () => api.get("/radnje"),
  getById: (id) => api.get(`/radnje/${id}`),
  save: (radnja) => api.post("/radnje", radnja),
  update: (id, radnja) => api.put(`/radnje/${id}`, radnja),
  delete: (id) => api.delete(`/radnje/${id}`),
};

export const proizvodApi = {
  getAll: () => api.get("/proizvodi"),
  getById: (id) => api.get(`/proizvodi/${id}`),
  search: (naziv) => api.get(`/proizvodi/pretraga?naziv=${naziv}`),
  save: (proizvod) => api.post("/proizvodi", proizvod),
  update: (id, proizvod) => api.put(`/proizvodi/${id}`, proizvod),
  delete: (id) => api.delete(`/proizvodi/${id}`),
};

export const porudzbinаApi = {
  getAll: () => api.get("/porudzbine"),
  getByKorisnik: (korisnikId) => api.get(`/porudzbine/korisnik/${korisnikId}`),
  getById: (id) => api.get(`/porudzbine/${id}`),
  save: (porudzbina) => api.post("/porudzbine", porudzbina),
  update: (id, porudzbina) => api.put(`/porudzbine/${id}`, porudzbina),
  delete: (id) => api.delete(`/porudzbine/${id}`),
};

export const radnjaProizvodApi = {
  getAll: () => api.get("/radnja-proizvod"),
  getById: (id) => api.get(`/radnja-proizvod/${id}`),
  save: (rp) => api.post("/radnja-proizvod", rp),
  update: (id, rp) => api.put(`/radnja-proizvod/${id}`, rp),
  delete: (id) => api.delete(`/radnja-proizvod/${id}`),
};

export const authApi = {
  login: (username, password) =>
    api.post("/auth/login", { username, password }),
  register: (korisnik) => api.post("/auth/register", korisnik),
};

export const stavkaApi = {
  save: (stavka) => api.post("/stavke", stavka),
};

export default api;