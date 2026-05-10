import { TestBed } from '@angular/core/testing';

import { KuotaService } from './kuota.service';

describe('KuotaService', () => {
  let service: KuotaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(KuotaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
