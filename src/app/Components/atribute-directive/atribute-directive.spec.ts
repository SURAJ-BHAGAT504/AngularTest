import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AtributeDirective } from './atribute-directive';

describe('AtributeDirective', () => {
  let component: AtributeDirective;
  let fixture: ComponentFixture<AtributeDirective>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AtributeDirective]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AtributeDirective);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
