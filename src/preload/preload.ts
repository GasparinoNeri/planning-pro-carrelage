import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('api', {
  getDashboardStats: () => ipcRenderer.invoke('dashboard:getStats'),

  getClients: () => ipcRenderer.invoke('clients:getAll'),
  createClient: (data: {
    nom: string;
    telephone?: string;
    email?: string;
    adresse?: string;
  }) => ipcRenderer.invoke('clients:create', data),

  updateClient: (
    id: number,
    data: {
      nom?: string;
      telephone?: string;
      email?: string;
      adresse?: string;
    }
  ) => ipcRenderer.invoke('clients:update', id, data),

  deleteClient: (id: number) => ipcRenderer.invoke('clients:delete', id),

    getEmployes: () => ipcRenderer.invoke('employes:getAll'),

  createEmploye: (data: {
    nom: string;
    role: string;
  }) => ipcRenderer.invoke('employes:create', data),

  deleteEmploye: (id: number) => ipcRenderer.invoke('employes:delete', id),
  getServices: () => ipcRenderer.invoke('services:getAll'),

  createService: (data: {
    nom: string;
    prix: number;
  }) => ipcRenderer.invoke('services:create', data),

  deleteService: (id: number) => ipcRenderer.invoke('services:delete', id),

  getRendezVous: () => ipcRenderer.invoke('rendezvous:getAll'),

  createRendezVous: (data: {
    clientId: number;
    employeId: number;
    date: string;
    serviceIds: number[];
  }) => ipcRenderer.invoke('rendezvous:create', data),

  deleteRendezVous: (id: number) => ipcRenderer.invoke('rendezvous:delete', id),

  getChantiers: () => ipcRenderer.invoke('chantiers:getAll'),

  createChantier: (data: {
    nom: string;
    adresse: string;
    statut: string;
    clientId: number;
  }) => ipcRenderer.invoke('chantiers:create', data),

  deleteChantier: (id: number) => ipcRenderer.invoke('chantiers:delete', id),

  getDevis: () => ipcRenderer.invoke('devis:getAll'),

  createDevis: (data: {
    montant: number;
    statut: string;
    clientId: number;
    chantierId?: number | null;
  }) => ipcRenderer.invoke('devis:create', data),

  deleteDevis: (id: number) => ipcRenderer.invoke('devis:delete', id),

  getTaches: () => ipcRenderer.invoke('taches:getAll'),

  createTache: (data: {
    titre: string;
    terminee: boolean;
    employeId: number;
    chantierId: number;
  }) => ipcRenderer.invoke('taches:create', data),

  deleteTache: (id: number) => ipcRenderer.invoke('taches:delete', id),
});