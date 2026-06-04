import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  IonContent, IonHeader, IonToolbar, IonTitle, IonIcon,
  IonButton, IonRow, IonCol, IonCard, IonImg, IonCardContent,
  IonText,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { heartOutline, heart, star, leaf, restaurant } from 'ionicons/icons';
import { WishlistService } from 'src/app/services/wishlist/wishlist.service';
import { Strings } from 'src/app/enums/strings.enum';

@Component({
  selector: 'app-wishlist',
  templateUrl: './wishlist.page.html',
  styleUrls: ['./wishlist.page.scss'],
  standalone: true,
  imports: [
    CommonModule, RouterLink,
    IonContent, IonHeader, IonToolbar, IonTitle, IonIcon,
    IonButton, IonRow, IonCol, IonCard, IonImg, IonCardContent,
    IonText,
  ],
})
export class WishlistPage {
  private wishlistService = inject(WishlistService);
  currency = Strings.currency;

  wishlistItems = this.wishlistService.items;

  constructor() {
    addIcons({ heartOutline, heart, star, leaf, restaurant });
  }

  removeFromWishlist(event: Event, productId: number) {
    event.stopPropagation();
    event.preventDefault();
    this.wishlistService.remove(productId);
  }
}
