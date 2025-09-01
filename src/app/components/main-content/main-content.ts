import { Component } from '@angular/core';
import { Aside } from '../aside/aside';
import { SectionArticle } from '../section-article/section-article';

@Component({
  selector: 'app-main-content',
  imports: [SectionArticle,Aside],
  templateUrl: './main-content.html',
  styleUrl: './main-content.css'
})
export class MainContent {

}
