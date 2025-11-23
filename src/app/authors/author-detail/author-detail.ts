import { Component, Input } from '@angular/core';
import { Author } from '../../author.model';

@Component({
  selector: 'app-author-detail',
  imports: [],
  templateUrl: './author-detail.html',
  styleUrl: './author-detail.css',
})
export class AuthorDetail {
  @Input() author!: Author;

}
