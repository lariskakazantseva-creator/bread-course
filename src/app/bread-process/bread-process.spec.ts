import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BreadProcess } from './bread-process';

describe('BreadProcess', () => {
  let component: BreadProcess;
  let fixture: ComponentFixture<BreadProcess>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BreadProcess]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BreadProcess);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
