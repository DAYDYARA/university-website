import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SistemPendidikanComponent } from './sistem-pendidikan.component';

describe('SistemPendidikanComponent', () => {
  let component: SistemPendidikanComponent;
  let fixture: ComponentFixture<SistemPendidikanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SistemPendidikanComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SistemPendidikanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
