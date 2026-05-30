import { Routes } from '@angular/router';
import { Dashboard } from './app/pages/dashboard/dashboard';
import { Clients } from './app/pages/clients/clients';
import { Employes } from './app/pages/employes/employes';
import { Services } from './app/pages/services/services';
import { RendezVous } from './app/pages/rendez-vous/rendez-vous';
import { Chantiers } from './app/pages/chantiers/chantiers';
import { Devis } from './app/pages/devis/devis';
import { Taches } from './app/pages/taches/taches';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard },
  { path: 'clients', component: Clients },
  { path: 'employes', component: Employes },
  { path: 'services', component: Services },
  { path: 'rendez-vous', component: RendezVous },
  { path: 'chantiers', component: Chantiers },
  { path: 'devis', component: Devis },
  { path: 'taches', component: Taches }
];