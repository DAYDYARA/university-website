import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProdiService } from '../../services/prodi.service';
import { InfoPmbService } from '../../services/info-pmb.service';
import { KuotaProdiService } from '../../services/kuota-prodi.service';

@Component({
  standalone: true,
  selector: 'app-kuota-form',
  templateUrl: './kuota-prodi-form.component.html',
  imports: [CommonModule, ReactiveFormsModule]
})
export class KuotaProdiFormComponent implements OnInit {

  form!: FormGroup;
  isEdit = false;
  id!: number;

  prodis: any[] = [];
  infos: any[] = [];

  constructor(
    private fb: FormBuilder,
    private svc: KuotaProdiService,
    private prodiSvc: ProdiService,
    private infoSvc: InfoPmbService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.isEdit = !!this.id;

    this.form = this.fb.group({
      idProdi: [''],
      idInfoPmb: [''],
      jumKuota: ['']
    });

    this.prodiSvc.list().subscribe(r => this.prodis = r);
    this.infoSvc.list().subscribe(r => this.infos = r);

    if (this.isEdit) {
      this.svc.get(this.id).subscribe(d => this.form.patchValue(d));
    }
  }

  save() {
    if (this.isEdit) {
      this.svc.update(this.id, this.form.value).subscribe(() => {
        this.router.navigate(['/admin/kuota-prodi']);
      });
    } else {
      this.svc.add(this.form.value).subscribe(() => {
        this.router.navigate(['/admin/kuota-prodi']);
      });
    }
  }
}
