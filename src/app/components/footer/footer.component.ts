/*
import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {

}
*/

// ========================================
// FOOTER COMPONENT
// ========================================

// src/app/components/footer/footer.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LucideAngularModule, GraduationCap, Phone, Mail, MapPin, Facebook, Twitter, Instagram,Youtube, } from 'lucide-angular';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule, LucideAngularModule],
  template: `
    <footer class="bg-blue-950 text-white pt-12">

      <div class="max-w-7xl mx-auto px-6">

        <!-- LOGO & HEADER -->
        <div class="flex flex-col md:flex-row md:items-center gap-6 mb-12">
          <div class="flex items-center gap-4">
            <img src="assets/image/BLU.png" class="h-16 w-16 object-contain" />
            <img src="assets/image/POLINEMA.png" class="h-16 w-16 object-contain" />
          </div>

          <div class="leading-tight" style="font-family: 'Cinzel', serif;">
            <div class="text-2xl font-normal text-white">POLITEKNIK</div>
            <div class="text-2xl font-bold text-yellow-500">NEGERI MALANG</div>
          </div>
        </div>

        <!-- GRID FOOTER -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-10">

         <!-- PROGRAM PSDKU -->
          <div>
            <h3 class="font-bold mb-3">PROGRAM DIPLOMA PSDKU</h3>
            <ul class="space-y-2 text-gray-300">
              <li>D-IV Rekayasa Otomotif</li>
              <li>D-III Teknologi Sipil</li>
              <li>D-III Akuntansi</li>
              <li>D-III Teknologi Informasi</li>
            </ul>
          </div> 
      

           
          <!-- CABANG -->
          <div>
            <h3 class="font-bold mb-3">CABANG</h3>
            <ul class="space-y-2 text-gray-300">
              <li>Polinema Kampus Lumajang</li>
              <li>Polinema Kampus Kediri</li>
              <li>Polinema Kampus Pamekasan</li>
            </ul>
          </div>
        

         <!-- PENELITIAN -->
          <div>
            <h3 class="font-bold mb-3">PENELITIAN</h3>
            <ul class="space-y-2 text-gray-300">
              <li>Penelitian Mahasiswa</li>
              <li>Publikasi Penelitian</li>
              <li>Fasilitas Penelitian</li>
              <li>Kolaborasi Penelitian</li>
            </ul>
          </div>


            <!-- PHMP -->
          <div>
            <h3 class="font-bold mb-3">PUSAT HUBUNGAN MASYARAKAT</h3>

            <ul class="space-y-3 text-gray-300">
              <li class="flex items-start gap-2">
                <lucide-icon [img]="MapPin" [size]="16"></lucide-icon>
                BLU POLITEKNIK NEGERI MALANG<br/>
                Soekarno Hatta Street No.9<br/>
                Malang 65141 – East Java<br/>
              </li>

              <li class="flex items-center gap-2">
                <lucide-icon [img]="Phone" [size]="16"></lucide-icon>
                Telp. +62 ***********
              </li>

              <li class="flex items-center gap-2">
                <lucide-icon [img]="Mail" [size]="16"></lucide-icon>
                email&#64;humas.polinema.ac.id
              </li>
            </ul>
          </div>

        </div>

        <!-- LINE -->
        <div class="border-t border-gray-700 mt-10 pt-6"></div>

      </div>

      <!-- BOTTOM BAR -->
      <div class="w-full bg-[#005696] py-6 px-10 text-white">
        <div class="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">

    

        <!-- BOTTOM BAR -->
              <div class="w-full bg-[#005696] py-6 px-10 text-white">
                <div class="max-w-7xl mx-auto flex flex-col md:flex-row justify-center items-center gap-4 text-center">

          <!-- Icons -->
                  <div class="flex justify-center">
                    <div class="flex gap-4 justify-center items-center">
                      <lucide-icon [img]="Facebook" [size]="22"></lucide-icon>
                      <lucide-icon [img]="Youtube" [size]="22"></lucide-icon>
                      <lucide-icon [img]="Instagram" [size]="22"></lucide-icon>
                

           <!-- WhatsApp SVG -->
                 <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                     <path d="M20.52 3.48A11.78 11.78 0 0 0 12 .26 11.73 11.73 0 0 0 2.7 17.83L1 23l5.34-1.64a11.76 11.76 0 0 0 5.66 1.45h.01A11.73 11.73 0 0 0 20.52 3.48ZM12 21.3a9.52 9.52 0 0 1-4.85-1.33l-.35-.21-3.16.97.97-3.08-.23-.32a9.53 9.53 0 1 1 7.62 3.97Zm5.13-7.13c-.28-.14-1.64-.81-1.9-.9-.26-.1-.45-.14-.64.14-.19.28-.73.9-.9 1.09-.17.19-.33.21-.61.07-.28-.14-1.18-.43-2.24-1.38-.83-.74-1.38-1.65-1.54-1.93-.16-.28-.02-.43.12-.57.12-.12.28-.33.42-.49.14-.16.19-.28.28-.47.09-.19.05-.35-.02-.49-.07-.14-.64-1.54-.88-2.11-.23-.55-.47-.48-.64-.49h-.55c-.19 0-.49.07-.75.35-.26.28-1 1-1 2.43s1.03 2.82 1.17 3.01c.14.19 2.03 3.1 5.02 4.35 3 1.24 3 0.83 3.54 0.78.54-.05 1.64-.67 1.87-1.32.23-.64.23-1.19.16-1.32-.07-.14-.26-.21-.54-.35Z"/>
                        </svg>

            <!-- Telegram SVG -->
                <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9.04 15.34 8.9 19.2c.32 0 .46-.14.63-.31l3.02-2.88 4.2 3.07c.77.42 1.31.2 1.51-.71l2.73-12.84h.01c.24-1.12-.4-1.56-1.16-1.28L3.37 10.15c-1.09.42-1.07 1.03-.19 1.31l4.9 1.53 11.37-7.18c.53-.35 1.01-.16.61.19"/>
                      </svg>
                    </div>
                  </div>
                 </div>
              </div>

                `
              })
              export class FooterComponent {
                readonly Phone = Phone;
                readonly Mail = Mail;
                readonly MapPin = MapPin;
                readonly Facebook = Facebook;
                readonly Instagram = Instagram;
                readonly Youtube = Youtube;


              }
