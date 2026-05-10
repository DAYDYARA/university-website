import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SaranaFasilitasDetailComponent } from './sarana-fasilitas-detail.component';

describe('SaranaFasilitasDetailComponent', () => {
  let component: SaranaFasilitasDetailComponent;
  let fixture: ComponentFixture<SaranaFasilitasDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SaranaFasilitasDetailComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SaranaFasilitasDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
