import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SaranaFasilitasComponent } from './sarana-fasilitas.component';

describe('SaranaFasilitasComponent', () => {
  let component: SaranaFasilitasComponent;
  let fixture: ComponentFixture<SaranaFasilitasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SaranaFasilitasComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SaranaFasilitasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
