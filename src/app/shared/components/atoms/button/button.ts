import { Component, input, output } from '@angular/core';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-button',
  imports: [ButtonModule],
  templateUrl: './button.html',
  styleUrl: './button.scss'
})
export class Button {

  label = input<string>();
  clicked = output<any>();

   onClick(event: any) {
    this.clicked.emit(event);
  }
}
