import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LogoMaskotComponent } from './logo-maskot.component';

describe('LogoMaskotComponent', () => {
  let component: LogoMaskotComponent;
  let fixture: ComponentFixture<LogoMaskotComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LogoMaskotComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LogoMaskotComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
