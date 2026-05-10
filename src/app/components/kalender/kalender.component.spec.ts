import { ComponentFixture, TestBed } from '@angular/core/testing';
import { KalenderComponent } from './kalender.component';
import { FormsModule } from '@angular/forms';

describe('KalenderComponent', () => {
  let component: KalenderComponent;
  let fixture: ComponentFixture<KalenderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // Karena KalenderComponent adalah Standalone, kita masukkan ke 'imports'
      imports: [KalenderComponent, FormsModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(KalenderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with empty searchQuery', () => {
    expect(component.searchQuery).toBe('');
  });
});