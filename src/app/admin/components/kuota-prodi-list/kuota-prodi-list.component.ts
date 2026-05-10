import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { KuotaProdiService } from '../../services/kuota-prodi.service';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-kuota-list',
  templateUrl: './kuota-prodi-list.component.html',
  imports: [CommonModule]
})
export class KuotaProdiListComponent implements OnInit {

  list: any[] = [];

  constructor(private svc: KuotaProdiService, private router: Router) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.svc.view().subscribe(r => this.list = r || []);
  }

  add() {
    this.router.navigate(['/admin/kuota-prodi/add']);
  }

  edit(id: number) {
    this.router.navigate(['/admin/kuota-prodi/edit', id]);
  }

  delete(id: number) {
    if (confirm('Hapus kuota?')) {
      this.svc.delete(id).subscribe(() => this.load());
    }
  }
}
