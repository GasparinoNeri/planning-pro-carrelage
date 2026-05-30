import { TestBed } from '@angular/core/testing';

import { Electron } from './electron.service';

describe('Electron', () => {
  let service: Electron;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Electron);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
