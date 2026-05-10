//import { Routes } from '@angular/router';

//export const routes: Routes = [];

import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { ProgramsComponent } from './components/programs/programs.component';
import { AdmissionsComponent } from './components/admissions/admissions.component';
import { ResearchComponent } from './components/research/research.component';
import { CampusLifeComponent } from './components/campus-life/campus-life.component';
import { AboutComponent } from './components/about/about.component';
import { PmbComponent } from './components/pmb/pmb.component';
import {  KurikulumComponent } from './components/kurikulum/kurikulum.component';
import {  ProdiComponent} from './components/prodi/prodi.component';
import {  JadwalKuliahComponent } from './components/jadwal-kuliah/jadwal-kuliah.component';
import { KalenderComponent } from './components/kalender/kalender.component';
import { NewsListComponent } from './components/news-list/news-list.component';
import { NewsDetailComponent } from './components/news-detail/news-detail.component';
import { LoginComponent } from './auth/login/login.component';
import { authGuard } from './admin/guards/auth.guard';
import { LokasiComponent } from './components/lokasi/lokasi.component';
import { VisiMisiComponent } from './components/visi-misi/visi-misi.component';
import { SejarahComponent } from './components/sejarah/sejarah.component';
import { ProfileSingkatComponent } from './components/profile-singkat/profile-singkat.component';
import { LogoMaskotComponent } from './components/logo-maskot/logo-maskot.component';
import { SistemPendidikanComponent } from './components/sistem-pendidikan/sistem-pendidikan.component';
import { AlumniComponent } from './components/alumni/alumni.component';
import { DosenComponent } from './components/dosen/dosen.component';
import { JobPortalComponent } from './components/job-portal/job-portal.component';
import { SaranaFasilitasComponent } from './components/sarana-fasilitas/sarana-fasilitas.component';
import { SaranaFasilitasDetailComponent } from './components/sarana-fasilitas-detail/sarana-fasilitas-detail.component';
import { UkmComponent } from './components/ukm/ukm.component';
import { StrukturKepemimpinanComponent } from './components/struktur-kepemimpinan/struktur-kepemimpinan.component';
import { StrukturOrganisasiDetailComponent } from './components/struktur-organisasi-detail/struktur-organisasi-detail.component';




export const routes: Routes = [

  // PUBLIC PAGES
  { path: '', component: HomeComponent },
  { path: 'programs', component: ProgramsComponent },
  { path: 'programs/:id', component: ProgramsComponent },
  { path: 'admissions', component: AdmissionsComponent },
  { path: 'research', component: ResearchComponent },
  { path: 'campus-life', component: CampusLifeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'pmb', component: PmbComponent},
  { path: 'kurikulum', component: KurikulumComponent},
  { path: 'Prodi', component: ProdiComponent},
  { path: 'jadwal-kuliah', component: JadwalKuliahComponent},
  { path: 'kalender', component: KalenderComponent },
  { path: 'berita', component: NewsListComponent },
  { path: 'berita/:id', component: NewsDetailComponent },
  { path: 'lokasi', component: LokasiComponent },
  { path: 'visi-misi', component: VisiMisiComponent },
  { path: 'sejarah', component: SejarahComponent },
  { path: 'profile-singkat', component: ProfileSingkatComponent },
  { path: 'logo-maskot', component: LogoMaskotComponent },
  { path: 'sistem-pendidikan', component: SistemPendidikanComponent },
  { path: 'alumni', component: AlumniComponent },
  { path: 'dosen', component: DosenComponent},
  { path: 'job-portal', component: JobPortalComponent},
    {path: 'sarana-fasilitas',
    children: [
      { path: '', component: SaranaFasilitasComponent },
      { path: ':slug', component: SaranaFasilitasDetailComponent },
    ],
  },

  { path: 'ukm', component: UkmComponent },

  {
    path: 'struktur-kepemimpinan',
    children: [
      { path: '', component: StrukturKepemimpinanComponent },
      { path: ':slug', component: StrukturOrganisasiDetailComponent },
    ],
  },

  {
    path: 'data-mahasiswa',
    loadComponent: () =>
      import('./components/data-mahasiswa/data-mahasiswa.component').then(
        (m) => m.DataMahasiswaComponent
      ),
  },
  
  
   // ================= LOGIN =================
  {
    path: 'login',
    loadComponent: () =>
      import('./auth/login/login.component')
        .then(m => m.LoginComponent)
  },

  // ================= ADMIN =================
  {
    path: 'admin',
    canActivate: [authGuard],
    loadChildren: () =>
      import('./admin/admin.routes')
        .then(m => m.ADMIN_ROUTES)
  },

  // ================= FALLBACK =================
  { path: '**', redirectTo: '' }
];