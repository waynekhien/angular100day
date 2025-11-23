import { Component } from '@angular/core';
import { AuthorDetail } from "../authors/author-detail/author-detail";
import { AuthorList } from "../authors/author-list/author-list";

@Component({
  selector: 'app-day8-output-binding',
  imports: [AuthorDetail, AuthorList],
  templateUrl: './day8-output-binding.html',
  styleUrl: './day8-output-binding.css',
})
export class Day8OutputBinding {

}
