import { TestBed } from '@angular/core/testing';

import { InfoPmbService } from './info-pmb.service';

describe('InfoPmbService', () => {
  let service: InfoPmbService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(InfoPmbService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
