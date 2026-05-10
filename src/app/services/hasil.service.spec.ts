import { TestBed } from '@angular/core/testing';

import { HasilService } from './hasil.service';

describe('HasilService', () => {
  let service: HasilService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HasilService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
