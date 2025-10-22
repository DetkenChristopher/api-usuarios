import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TablaPersonaje } from './tabla-personaje';

describe('TablaPersonaje', () => {
  let component: TablaPersonaje;
  let fixture: ComponentFixture<TablaPersonaje>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TablaPersonaje]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TablaPersonaje);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
