import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './components/footer/footer';
import { Header } from './components/header/header';
import { Nav } from './components/nav/nav';

import { MainContent } from './components/main-content/main-content';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Header,Nav,MainContent,Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('HtmlSemantic');
}
