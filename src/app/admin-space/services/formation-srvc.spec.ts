import { TestBed } from '@angular/core/testing';

import { FormationSrvc } from './formation-srvc';

describe('FormationSrvc', () => {
  let service: FormationSrvc;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FormationSrvc);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
