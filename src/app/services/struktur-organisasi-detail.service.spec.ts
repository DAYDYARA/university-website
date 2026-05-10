import { TestBed } from '@angular/core/testing';

import { StrukturOrganisasiDetailService } from './struktur-organisasi-detail.service';

describe('StrukturOrganisasiDetailService', () => {
  let service: StrukturOrganisasiDetailService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StrukturOrganisasiDetailService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
