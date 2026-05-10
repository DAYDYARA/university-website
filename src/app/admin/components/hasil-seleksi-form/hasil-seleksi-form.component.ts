import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProdiService } from '../../services/prodi.service';
import { InfoPmbService } from '../../services/info-pmb.service';
import { HasilSeleksiService } from '../../services/hasil-seleksi.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-hasil-form',
  templateUrl: './hasil-seleksi-form.component.html',
  imports: [CommonModule, FormsModule]
})
export class HasilSeleksiFormComponent implements OnInit {

  prodis: any[] = [];
  infos: any[] = [];
  isEdit = false;
  id!: number;

  model: any = {
    idProdi: '',
    idInfoPmb: '',
    daftar: '',
    diterima: ''
  };

  file!: File;

  constructor(
    private prodiSvc: ProdiService,
    private infoSvc: InfoPmbService,
    private svc: HasilSeleksiService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.isEdit = !!this.id;

    this.prodiSvc.list().subscribe(r => this.prodis = r);
    this.infoSvc.list().subscribe(r => this.infos = r);

    if (this.isEdit) {
      this.svc.list().subscribe(items => {
        const item = (items || []).find(x => x.id_hasil === this.id);
        if (item) {
          this.model.idProdi = item.idProdi;
          this.model.idInfoPmb = item.idInfoPmb;
          this.model.daftar = item.daftar;
          this.model.diterima = item.diterima;
        }
      });
    }
  }

  onFileSelected(event: any) {
    this.file = event.target.files[0];
  }

submit() {
  const formData = new FormData();
  formData.append('idProdi', String(this.model.idProdi));
  formData.append('idInfoPmb', String(this.model.idInfoPmb));
  formData.append('daftar', String(this.model.daftar ?? 0));
  formData.append('diterima', String(this.model.diterima ?? 0));

  // FILE OPTIONAL
  if (this.file) {
    formData.append('file', this.file);
  }

  // EDIT → kirim ID
  if (this.isEdit) {
    formData.append('id', String(this.id));
  }

  this.svc.save(formData).subscribe({
    next: () => {
      alert(this.isEdit ? 'Data berhasil diupdate' : 'Data berhasil disimpan');
      this.router.navigate(['/admin/hasil-seleksi']);
    },
    error: err => {
      console.error('SAVE ERROR', err);
      alert('Gagal menyimpan data');
    }
  });
}


}