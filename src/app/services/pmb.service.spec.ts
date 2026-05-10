import { TestBed } from '@angular/core/testing';

import { PmbService } from './pmb.service';

describe('PmbService', () => {
  let service: PmbService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PmbService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
