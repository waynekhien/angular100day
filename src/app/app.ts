import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
// import { For } from "./for/for";
// import { Hello } from "./hello/hello";
// import { Day6ClassStyleBinding } from "./day-6-class-style-binding/day-6-class-style-binding";
// import { Day7InputBinding } from "./day7-input-binding/day7-input-binding";
import { Day8OutputBinding } from "./day8-output-binding/day8-output-binding";
import { AuthorDetail } from './authors/author-detail/author-detail';
import { AuthorList } from './authors/author-list/author-list';

@Component({
  selector: 'app-root',
  imports: [FormsModule, Day8OutputBinding, AuthorDetail, AuthorList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular100day');

  // currentProgress = 70;

}
