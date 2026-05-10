import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InfoPmbService } from '../../services/info-pmb.service';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-info-list',
  templateUrl: './info-list.component.html',
  imports: [CommonModule]
})
export class InfoListComponent implements OnInit {

  list: any[] = [];

  constructor(private svc: InfoPmbService, private router: Router) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.svc.list().subscribe(r => this.list = r || []);
  }

  add() {
    this.router.navigate(['/admin/info-pmb/add']);
  }

  edit(id: number) {
    this.router.navigate(['/admin/info-pmb/edit', id]);
  }

  delete(id: number) {
    if (confirm('Hapus info?')) {
      this.svc.delete(id).subscribe(() => this.load());
    }
  }
}
