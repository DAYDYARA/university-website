import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProdiService } from '../../services/prodi.service';

@Component({
  standalone: true,
  selector: 'app-prodi-form',
  templateUrl: './prodi-form.component.html',
  imports: [CommonModule, ReactiveFormsModule]
})
export class ProdiFormComponent implements OnInit {

  form!: FormGroup;
  isEdit = false;
  id!: number;

  constructor(
    private fb: FormBuilder,
    private svc: ProdiService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.isEdit = !!this.id;

    this.form = this.fb.group({ nama_prodi: [''] });

    if (this.isEdit) {
      this.svc.get(this.id).subscribe(d => this.form.patchValue(d));
    }
  }

  save() {
    if (this.isEdit) {
      this.svc.update(this.id, this.form.value).subscribe(() => {
        this.router.navigate(['/admin/prodi']);
      });
    } else {
      this.svc.add(this.form.value).subscribe(() => {
        this.router.navigate(['/admin/prodi']);
      });
    }
  }
}
