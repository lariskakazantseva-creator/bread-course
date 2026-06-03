import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BreadComments } from './bread-comments';

describe('BreadComments', () => {
  let component: BreadComments;
  let fixture: ComponentFixture<BreadComments>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BreadComments]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BreadComments);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
