import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MiniButtonsComponent } from './mini-buttons.component';

describe('MiniButtonsComponent', () => {
  let component: MiniButtonsComponent;
  let fixture: ComponentFixture<MiniButtonsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MiniButtonsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MiniButtonsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
