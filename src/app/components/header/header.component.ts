/*
import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

}
*/

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LucideAngularModule, GraduationCap, Menu, X, Mail, Phone, Facebook, Twitter, Instagram, Linkedin } from 'lucide-angular';
import { PmbComponent } from '../pmb/pmb.component';
import { KalenderComponent } from '../kalender/kalender.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, LucideAngularModule, PmbComponent, KalenderComponent],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  mobileMenuOpen = false;
  
  // Register icons
  readonly GraduationCap = GraduationCap;
  readonly Menu = Menu;
  readonly X = X;
  readonly Mail = Mail;
  readonly Phone = Phone;
  readonly Facebook = Facebook;
  readonly Twitter = Twitter;
  readonly Instagram = Instagram;
  readonly Linkedin = Linkedin;

  navigation = [
    { name: 'AKADEMIK ', path: '/programs' },
    { name: 'TENTANG POLINEMA', path: '/admissions' },
    { name: 'KEHIDUPAN KAMPUS ', path: '/research' },
    { name: 'INFORMASI', path: '/campus-life' },
  ];

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen = false;
  }
}
