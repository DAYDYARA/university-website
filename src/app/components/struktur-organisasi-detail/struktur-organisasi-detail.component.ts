import { Component } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router'; // <-- IMPORT PENTING
import { CommonModule } from '@angular/common';
import { StrukturOrganisasiDetailService } from '../../services/struktur-organisasi-detail.service';

@Component({
  selector: 'app-struktur-organisasi-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './struktur-organisasi-detail.component.html',
  styleUrl: './struktur-organisasi-detail.component.css',
})
export class StrukturOrganisasiDetailComponent {
  strukturOrgan: any;

  constructor(
    private route: ActivatedRoute,
    private strukturService: StrukturOrganisasiDetailService
  ) {}

  ngOnInit() {
    const slug = this.route.snapshot.paramMap.get('slug');
    console.log('Slug diterima:', slug);

    this.strukturOrgan = this.strukturService.getStruktur(slug);
    console.log('Data struktur organisasi:', this.strukturOrgan);
  }
}