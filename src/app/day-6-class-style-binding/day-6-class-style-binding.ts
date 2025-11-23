import { Component } from '@angular/core';

@Component({
  selector: 'app-day-6-class-style-binding',
  imports: [],
  templateUrl: './day-6-class-style-binding.html',
  styleUrl: './day-6-class-style-binding.css',
})
export class Day6ClassStyleBinding {
  isDanger = false;
  isWarning = false;

  classes = "box red-border yellow-bg"
}
