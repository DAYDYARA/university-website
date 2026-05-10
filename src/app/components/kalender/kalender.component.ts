import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-kalender',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './kalender.component.html', 
  styleUrls: ['./kalender.component.css'] 
})
export class KalenderComponent {
  searchQuery: string = '';
  downloadKalender() { alert('Download dimulai...'); }
}
