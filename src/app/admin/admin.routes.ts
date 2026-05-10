// admin.routes.ts

import { Routes } from '@angular/router';
import { AdminLayoutComponent } from './admin-layout.component';

// DASHBOARD
import { DashboardComponent } from './components/dashboard/dashboard.component';

// PRODI
import { ProdiListComponent } from './components/prodi-list/prodi-list.component';
import { ProdiFormComponent } from './components/prodi-form/prodi-form.component';

// INFO PMB
import { InfoListComponent } from './components/info-list/info-list.component';
import { InfoFormComponent } from './components/info-form/info-form.component';

// KUOTA PRODI
import { KuotaProdiListComponent } from './components/kuota-prodi-list/kuota-prodi-list.component';
import { KuotaProdiFormComponent } from './components/kuota-prodi-form/kuota-prodi-form.component';

// HASIL SELEKSI
import { HasilSeleksiListComponent } from './components/hasil-seleksi-list/hasil-seleksi-list.component';
import { HasilSeleksiFormComponent } from './components/hasil-seleksi-form/hasil-seleksi-form.component';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    component: AdminLayoutComponent,
    children: [

      // DEFAULT
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

      // DASHBOARD
      { path: 'dashboard', component: DashboardComponent },

      // PRODI
      { path: 'prodi', component: ProdiListComponent },
      { path: 'prodi/add', component: ProdiFormComponent },
      { path: 'prodi/edit/:id', component: ProdiFormComponent },

      // INFO PMB
      { path: 'info-pmb', component: InfoListComponent },
      { path: 'info-pmb/add', component: InfoFormComponent },
      { path: 'info-pmb/edit/:id', component: InfoFormComponent },

      // KUOTA PRODI
      { path: 'kuota-prodi', component: KuotaProdiListComponent },
      { path: 'kuota-prodi/add', component: KuotaProdiFormComponent },
      { path: 'kuota-prodi/edit/:id', component: KuotaProdiFormComponent },

      // HASIL SELEKSI
      { path: 'hasil-seleksi', component: HasilSeleksiListComponent },
      { path: 'hasil-seleksi/add', component: HasilSeleksiFormComponent },
      { path: 'hasil-seleksi/edit/:id', component: HasilSeleksiFormComponent },

    ]
  }
];