import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { Agenda } from './pages/agenda/agenda';
import { Connection } from './pages/connection/connection';
import { Mission } from './pages/mission/mission';
import { Paramettre } from './pages/paramettre/paramettre';
import { Tache } from './pages/tache/tache';
import { Note } from './pages/note/note';

export const routes: Routes = [
  { path: 'dashboard', component: Dashboard },
  { path: 'agenda', component: Agenda },
  { path: 'connection', component: Connection },
  { path: 'mission', component: Mission },
  { path: 'note', component: Note },
  { path: 'paramettre', component: Paramettre },
  { path: 'tache', component: Tache},

  {path: '', redirectTo: 'dashboard', pathMatch: 'full'},
];
