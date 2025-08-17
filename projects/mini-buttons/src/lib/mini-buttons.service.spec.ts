import { TestBed } from '@angular/core/testing';

import { MiniButtonsService } from './mini-buttons.service';

describe('MiniButtonsService', () => {
  let service: MiniButtonsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MiniButtonsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
