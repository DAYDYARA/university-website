// dashboard.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { ProdiService } from '../../services/prodi.service';
import { InfoPmbService } from '../../services/info-pmb.service';
import { KuotaProdiService } from '../../services/kuota-prodi.service';
import { HasilSeleksiService } from '../../services/hasil-seleksi.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  standalone: true,
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
  imports: [CommonModule]
})
export class DashboardComponent implements OnInit {

  totalProdi = 0;
  totalInfo = 0;
  totalKuota = 0;
  totalSeleksi = 0;

  constructor(
    private prodi: ProdiService,
    private info: InfoPmbService,
    private kuota: KuotaProdiService,
    private hasil: HasilSeleksiService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.prodi.list().subscribe(r => this.totalProdi = (r || []).length);
    this.info.list().subscribe(r => this.totalInfo = (r || []).length);
    this.kuota.view().subscribe(r => this.totalKuota = (r || []).length);
    this.hasil.view().subscribe(r => this.totalSeleksi = (r || []).length);
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}