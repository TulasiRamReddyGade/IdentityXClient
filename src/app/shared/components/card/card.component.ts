import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-card',
  imports: [MatCardModule, CommonModule],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss',
})
export class CardComponent {
  @Input('content') displayContent: CardComponentValue = {
    hideCardHeader: true,
    hideCardTitleGroup: true,
    hideCardTitle: true,
    cardTitleContent: '',
    hideCardSubtitle: true,
    cardSubtitle: '',
    hideCardImage: true,
    cardImageSrc: '',
    cardImageAlt: '',
    hideCardContent: true,
    cardContent: '',
  };
}

export interface CardComponentValue {
  hideCardHeader: boolean;
  hideCardTitleGroup: boolean;
  hideCardTitle: boolean;
  cardTitleContent: string;
  hideCardSubtitle: boolean;
  cardSubtitle: string;
  hideCardImage: boolean;
  cardImageSrc: string;
  cardImageAlt: string;
  hideCardContent: boolean;
  cardContent: string;
}
