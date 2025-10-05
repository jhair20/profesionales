import { CommonModule } from '@angular/common';
import { Component, input, TemplateRef } from '@angular/core';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-card',
  imports: [CardModule, CommonModule],
  templateUrl: './card.html',
  styleUrl: './card.scss'
})
export class Card {
  content = input<TemplateRef<any>>();
  padding = input<string>();
  margin = input<string>();
  height = input<string>();
}
