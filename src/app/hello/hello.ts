import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-hello',
  imports: [FormsModule],
  templateUrl: './hello.html',
  styleUrl: './hello.css',
})
export class Hello {
  name = 'angular';

  inputType = 'text';

  user = {
    name: 'Khien',
    age: 22,
  };

  handler() {
    console.log('clicked');
  }
}
