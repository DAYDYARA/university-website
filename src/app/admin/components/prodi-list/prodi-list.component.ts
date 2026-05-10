import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ProdiService } from '../../services/prodi.service';

@Component({
  standalone: true,
  selector: 'app-prodi-list',
  templateUrl: './prodi-list.component.html',
  imports: [CommonModule, RouterModule]   // <-- PENTING!: RouterModule di sini
})
export class ProdiListComponent implements OnInit {

  list: any[] = [];

  constructor(private svc: ProdiService, private router: Router) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.svc.list().subscribe(r => this.list = r || []);
  }

  goToAdd() {
    this.router.navigate(['/admin/prodi/add']);
  }

  edit(id: number) {
    this.router.navigate(['/admin/prodi/edit', id]);
  }

  delete(id: number) {
    if (confirm('Yakin hapus?')) {
      this.svc.delete(id).subscribe(() => this.load());
    }
  }
}
