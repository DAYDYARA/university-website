import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfileSingkatComponent } from './profile-singkat.component';

describe('ProfileSingkatComponent', () => {
  let component: ProfileSingkatComponent;
  let fixture: ComponentFixture<ProfileSingkatComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfileSingkatComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProfileSingkatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
