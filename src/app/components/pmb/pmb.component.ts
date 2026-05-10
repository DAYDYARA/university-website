import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PmbService, Pmb } from '../../services/pmb.service';
import { ProdiService, Prodi } from '../../services/prodi.service';
import { KuotaService, KuotaView } from '../../services/kuota.service';
import { HasilService, HasilView } from '../../services/hasil.service';

@Component({
  selector: 'app-pmb',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pmb.component.html',
  styleUrls: ['./pmb.component.css']
})
export class PmbComponent implements OnInit {

  /** ====== STATE ====== */
  loading: boolean = true;

  /** ====== DATA DARI BACKEND ====== */
  infoPmb: Pmb[] = [];
  prodiList: Prodi[] = [];
  kuotaList: KuotaView[] = [];
  hasilList: HasilView[] = [];

  constructor(
    private pmbSvc: PmbService,
    private prodiSvc: ProdiService,
    private kuotaSvc: KuotaService,
    private hasilSvc: HasilService
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.loading = true;

    this.pmbSvc.getAll().subscribe(res => {
      this.infoPmb = res;
      this.loading = false;
    });

    this.prodiSvc.getAll().subscribe(res => {
      this.prodiList = res;
    });

    this.kuotaSvc.getAll().subscribe(res => {
      this.kuotaList = res;
    });

    this.hasilSvc.getAll().subscribe(res => {
      this.hasilList = res;
    });
  }
}
