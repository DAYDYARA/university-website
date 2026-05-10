import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HasilSeleksiService } from '../../services/hasil-seleksi.service';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-hasil-list',
  templateUrl: './hasil-seleksi-list.component.html',
  imports: [CommonModule]
})
export class HasilSeleksiListComponent implements OnInit {

  list: any[] = [];

  constructor(private svc: HasilSeleksiService, private router: Router) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.svc.view().subscribe(r => this.list = r || []);
  }

  add() {
    this.router.navigate(['/admin/hasil-seleksi/add']);
  }

  edit(id: number) {
    this.router.navigate(['/admin/hasil-seleksi/edit', id]);
  }

  delete(id: number) {
    if (confirm('Hapus hasil seleksi?')) {
      this.svc.delete(id).subscribe(() => this.load());
    }
  }
}
