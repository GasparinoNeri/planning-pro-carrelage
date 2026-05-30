export interface DashboardStats {
  clients: number;
  rendezVous: number;
  chantiers: number;
  devis: number;
  taches: number;
}

export interface Client {
  id: number;
  nom: string;
  telephone?: string | null;
  email?: string | null;
  adresse?: string | null;
  rendezVous?: RendezVous[];
  chantiers?: Chantier[];
  devis?: Devis[];
}

export interface ClientFormData {
  nom: string;
  telephone?: string;
  email?: string;
  adresse?: string;
}

export interface ElectronApi {
  getDashboardStats: () => Promise<DashboardStats>;

  getClients: () => Promise<Client[]>;
  createClient: (data: ClientFormData) => Promise<Client>;
  updateClient: (id: number, data: Partial<ClientFormData>) => Promise<Client>;
  deleteClient: (id: number) => Promise<Client>;
 
  getEmployes: () => Promise<Employe[]>;
  createEmploye: (data: EmployeFormData) => Promise<Employe>;
  deleteEmploye: (id: number) => Promise<Employe>;

  getServices: () => Promise<Service[]>;
  createService: (data: ServiceFormData) => Promise<Service>;
  deleteService: (id: number) => Promise<Service>;

  getRendezVous: () => Promise<RendezVous[]>;
  createRendezVous: (data: RendezVousFormData) => Promise<RendezVous>;
  deleteRendezVous: (id: number) => Promise<RendezVous>;

  getChantiers: () => Promise<Chantier[]>;
  createChantier: (data: ChantierFormData) => Promise<Chantier>;
  deleteChantier: (id: number) => Promise<Chantier>;

  getDevis: () => Promise<Devis[]>;
  createDevis: (data: DevisFormData) => Promise<Devis>;
  deleteDevis: (id: number) => Promise<Devis>;

  getTaches: () => Promise<Tache[]>;
  createTache: (data: TacheFormData) => Promise<Tache>;
  deleteTache: (id: number) => Promise<Tache>;
}

declare global {
  interface Window {
    api: ElectronApi;
  }
}

export interface Employe {
  id: number;
  nom: string;
  role: string;
  rendezVous?: RendezVous[];
  taches?: Tache[];
}

export interface EmployeFormData {
  nom: string;
  role: string;
}

export interface Service {
  id: number;
  nom: string;
  prix: number;
  surface?: number | null;
}

export interface ServiceFormData {
  nom: string;
  prix: number;
  surface?: number | null;
}

export interface RendezVous {
  id: number;
  date: string;
  client: Client;
  employe: Employe;
  services: {
    service: Service;
  }[];
}

export interface RendezVousFormData {
  clientId: number;
  employeId: number;
  date: string;
  serviceIds: number[];
}

export interface Chantier {
  id: number;
  nom: string;
  adresse: string;
  statut: string;
  clientId: number;
  client?: Client;
}

export interface ChantierFormData {
  nom: string;
  adresse: string;
  statut: string;
  clientId: number;
}

export interface Devis {
  id: number;
  montant: number;
  statut: string;
  client?: Client;
  chantier?: Chantier | null;
}

export interface DevisFormData {
  montant: number;
  statut: string;
  clientId: number;
  chantierId?: number | null;
}

export interface Tache {
  id: number;
  titre: string;
  terminee: boolean;
  employe?: Employe;
  chantier?: Chantier;
}

export interface TacheFormData {
  titre: string;
  terminee: boolean;
  employeId: number;
  chantierId: number;
}

export {};
