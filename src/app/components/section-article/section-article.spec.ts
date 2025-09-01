import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SectionArticle } from './section-article';

describe('SectionArticle', () => {
  let component: SectionArticle;
  let fixture: ComponentFixture<SectionArticle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SectionArticle]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SectionArticle);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
