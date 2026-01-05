import { TestBed } from '@angular/core/testing';

import { CandidatSrvc } from './candidat-srvc';

describe('CandidatSrvc', () => {
  let service: CandidatSrvc;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CandidatSrvc);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
