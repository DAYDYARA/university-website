import { Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Component, OnInit, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';

// Icons
import {
  LucideAngularModule,
  Users, BookOpen, Award, Globe, Star,
  Calendar, Eye, Clock, MapPin, ArrowRight,
  CheckCircle, Video, ChevronRight, TrendingUp, Target
} from 'lucide-angular';

// Services & Models
import { ProgramService } from '../../services/program.service';
import { NewsService } from '../../services/news.service';
import { EventService } from '../../services/event.service';

import { Program } from '../../models/program.model';
import { News } from '../../models/news.model';
import { Event } from '../../models/event.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, LucideAngularModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, AfterViewInit, OnDestroy {

  // ==============================
  // ICONS
  // ==============================
  readonly Users = Users;
  readonly BookOpen = BookOpen;
  readonly Award = Award;
  readonly Globe = Globe;
  readonly Star = Star;
  readonly Calendar = Calendar;
  readonly Eye = Eye;
  readonly Clock = Clock;
  readonly MapPin = MapPin;
  readonly ArrowRight = ArrowRight;
  readonly CheckCircle = CheckCircle;
  readonly Video = Video;
  readonly ChevronRight = ChevronRight;
  readonly TrendingUp = TrendingUp;
  readonly Target = Target;

  // ==============================
  // DATA
  // ==============================
  featuredPrograms: Program[] = [];
  news: News[] = [];
  events: Event[] = [];

  // ==============================
  // SLIDER
  // ==============================
  currentSlide = 0;
  images: string[] = [
    'assets/image/1.png',
    'assets/image/2.png',
    'assets/image/3.png',
    'assets/image/4.png'
  ];

  private destroy$ = new Subject<void>();
  private autoplayTimer: any = null;

  // ==============================
  // ANNOUNCEMENTS
  // ==============================
  announcements: string[] = [
    'Pembukaan pendaftaran mahasiswa baru',
    'Informasi beasiswa semester ini',
    'Jadwal ujian tengah semester',
    'Pengumuman penting akademik terbaru'
  ];

  // ==============================
  // STATS
  // ==============================
  actualStats = [1982, 503, 4146,4];  // Angka asli
  displayStats = [0, 0, 0,0];         // Angka yang ditampilkan & di-animate
  statsLabels = ['Didirikan', 'Pengajar & Staff', 'Mahasiswa', 'PRODI PSDKU Lumajang',];

  constructor(
  private programService: ProgramService,
  private newsService: NewsService,
  private eventService: EventService,
  private router: Router,
  @Inject(PLATFORM_ID) private platformId: Object
) {}


  // ==============================
  // LIFECYCLE HOOKS
  // ==============================
  ngOnInit(): void {
    this.programService.getPrograms()
      .pipe(takeUntil(this.destroy$))
      .subscribe(p => this.featuredPrograms = p.slice(0, 3));

    this.newsService.getNews()
      .pipe(takeUntil(this.destroy$))
      .subscribe(n => this.news = n.slice(0, 3));

    this.eventService.getEvents()
      .pipe(takeUntil(this.destroy$))
      .subscribe(e => this.events = e.slice(0, 4));
  }

  ngAfterViewInit(): void {
    this.updateSliderTransform();
    this.animateStats();  // Jalankan animasi angka
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    if (this.autoplayTimer) clearInterval(this.autoplayTimer);
  }

  // ==============================
  // SLIDER CONTROLS
  // ==============================
  goToSlide(index: number): void {
    if (index < 0) index = 0;
    if (index >= this.images.length) index = this.images.length - 1;
    this.currentSlide = index;
    this.updateSliderTransform();
  }

  private updateSliderTransform(): void {
  if (!isPlatformBrowser(this.platformId)) return;

  const slider = document.querySelector('.slider') as HTMLElement | null;
  if (!slider) return;
  slider.style.transition = 'transform 0.6s ease';
  slider.style.transform = `translateX(-${this.currentSlide * 100}%)`;
}


  // ==============================
  // ANNOUNCEMENTS NAVIGATION
  // ==============================
  navigateAnnouncement(index: number): void {
    const routeIdMap = [1, 2, 3, 4];
    const id = routeIdMap[index] || 1;
    this.router.navigate(['/announcement', id]);
  }

  // ==============================
  // NEWS NAVIGATION
  // ==============================
  goToNews(item: News): void {
    this.router.navigate(['/news-events', item.id]);
  }

  // ==============================
  // HELPERS
  // ==============================
  formatDate(date: string | Date): string {
    const d = new Date(date);
    return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  formatNumber(value: number): string {
    return value.toLocaleString('id-ID');
  }

  // ==============================
  // ANIMASI ANGKA STATS
  // ==============================
  animateStats(): void {
    this.actualStats.forEach((num, index) => {
      let start = 0;
      const duration = 1500; // durasi total animasi ms
      const stepTime = 20;   // interval update
      const steps = Math.ceil(duration / stepTime);
      const increment = Math.ceil(num / steps);

      const interval = setInterval(() => {
        start += increment;
        if (start >= num) {
          start = num;
          clearInterval(interval);
        }
        this.displayStats[index] = start;
      }, stepTime);
    });
  }
}
  