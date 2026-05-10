import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // <-- Tambahkan ini

@Component({
  selector: 'app-sarana-fasilitas',
  standalone: true,
  imports: [RouterModule], // <-- WAJIB supaya routerLink berfungsi
  templateUrl: './sarana-fasilitas.component.html',
  styleUrls: ['./sarana-fasilitas.component.css']
})
export class SaranaFasilitasComponent {

}
