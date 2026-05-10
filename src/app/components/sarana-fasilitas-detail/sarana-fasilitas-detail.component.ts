import { Component } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router'; // <-- IMPORT PENTING
import { CommonModule } from '@angular/common';
import { SaranaFasilitasDetailService } from '../../services/sarana-fasilitas-detail.service';

@Component({
  selector: 'app-sarana-fasilitas-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sarana-fasilitas-detail.component.html',
  styleUrl: './sarana-fasilitas-detail.component.css'
})
export class SaranaFasilitasDetailComponent {

  fasilitas: any;

  constructor(
    private route: ActivatedRoute,
    private fasilitasService: SaranaFasilitasDetailService
  ) {}

  ngOnInit() {
  const slug = this.route.snapshot.paramMap.get('slug');
  console.log("Slug diterima:", slug);

  this.fasilitas = this.fasilitasService.getFasilitas(slug);
  console.log("Data fasilitas:", this.fasilitas);
}

}