import { Component } from '@angular/core';
import { Section } from '../section/section';
import { Article } from '../article/article';

@Component({
  selector: 'app-section-article',
  imports: [Section,Article],
  templateUrl: './section-article.html',
  styleUrl: './section-article.css'
})
export class SectionArticle {

}
