import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { InfoPmbService } from '../../services/info-pmb.service';

@Component({
  standalone: true,
  selector: 'app-info-form',
  templateUrl: './info-form.component.html',
  imports: [CommonModule, ReactiveFormsModule]
})
export class InfoFormComponent implements OnInit {

  form!: FormGroup;
  isEdit = false;
  id: number | null = null;

  constructor(
    private fb: FormBuilder,
    private svc: InfoPmbService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      thn_ajaran: ['', Validators.required],
      jalur_masuk: ['', Validators.required],
      persyaratan: [''],
      langkah_daftar: [''],
      // PASTIKAN FIELD INI ADA DI FORM GROUP
      jadwal_selesai: ['', Validators.required],
    });

    const paramId = this.route.snapshot.paramMap.get('id');
    if (paramId) {
      this.id = Number(paramId);
      this.isEdit = true;

      this.svc.getById(this.id).subscribe({
        next: data => {
          this.form.patchValue(data);
        },
        error: err => {
          console.error('Gagal load data', err);
        }
      });
    }
  }

  save(): void {
    if (this.form.invalid) return;

    const payload = {
      thn_ajaran: this.form.value.thn_ajaran,
      jalur_masuk: this.form.value.jalur_masuk,
      persyaratan: this.form.value.persyaratan,
      langkah_daftar: this.form.value.langkah_daftar,
      // PASTIKAN FIELD INI DIKIRIM DALAM PAYLOAD
      jadwal_selesai: this.form.value.jadwal_selesai
    };

    if (this.isEdit && this.id !== null) {
      this.svc.update(this.id, payload).subscribe({
        next: () => this.router.navigate(['/admin/info-pmb']),
        error: err => console.error('Update gagal', err)
      });
    } else {
      this.svc.add(payload).subscribe({
        next: () => this.router.navigate(['/admin/info-pmb']),
        error: err => console.error('Simpan gagal', err)
      });
    }
  }
}