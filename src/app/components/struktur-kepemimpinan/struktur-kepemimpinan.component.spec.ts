import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StrukturKepemimpinanComponent } from './struktur-kepemimpinan.component';

describe('StrukturKepemimpinanComponent', () => {
  let component: StrukturKepemimpinanComponent;
  let fixture: ComponentFixture<StrukturKepemimpinanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StrukturKepemimpinanComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StrukturKepemimpinanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
