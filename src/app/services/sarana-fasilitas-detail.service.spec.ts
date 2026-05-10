import { TestBed } from '@angular/core/testing';

import { SaranaFasilitasDetailService } from './sarana-fasilitas-detail.service';

describe('SaranaFasilitasDetailService', () => {
  let service: SaranaFasilitasDetailService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SaranaFasilitasDetailService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
