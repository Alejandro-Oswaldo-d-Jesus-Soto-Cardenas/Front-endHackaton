import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NuevaNoticia } from './nueva-noticia.component';

describe('NuevaNoticia', () => {
  let component: NuevaNoticia;
  let fixture: ComponentFixture<NuevaNoticia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NuevaNoticia]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NuevaNoticia);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
