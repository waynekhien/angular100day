import { Component } from '@angular/core';
import { authors } from '../../author.model';
import { AuthorDetail } from "../author-detail/author-detail";

@Component({
  selector: 'app-author-list',
  imports: [AuthorDetail],
  templateUrl: './author-list.html',
  styleUrl: './author-list.css',
})
export class AuthorList {
  authors = authors;
  selectedAuthor: any;
  
  selectAuthor(author: any) {
    this.selectedAuthor = author;
  }
}
