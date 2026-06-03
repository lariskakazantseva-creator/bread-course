import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BreadCrudComponent } from './bread-crud';

describe('BreadCrud', () => {
  let component: BreadCrudComponent;
  let fixture: ComponentFixture<BreadCrudComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BreadCrudComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BreadCrudComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
