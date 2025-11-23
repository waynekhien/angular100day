import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-day7-input-binding',
  imports: [],
  templateUrl: './day7-input-binding.html',
  styleUrl: './day7-input-binding.css',
})
export class Day7InputBinding implements OnInit, OnChanges {
  @Input() set progress(val: number) {
    this._progress = val;
  };
  private _progress = 50;
  get progress() {
    return this._progress;
  }
  @Input() backgroundColor = '#ccc';
  @Input() progressColor = 'tomato';

  constructor() {}

  ngOnInit(): void {

  }

  ngOnChanges(changes: SimpleChanges): void {

  }
}
