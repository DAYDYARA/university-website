import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StrukturOrganisasiDetailComponent } from './struktur-organisasi-detail.component';

describe('StrukturOrganisasiDetailComponent', () => {
  let component: StrukturOrganisasiDetailComponent;
  let fixture: ComponentFixture<StrukturOrganisasiDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StrukturOrganisasiDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StrukturOrganisasiDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
