import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  IonContent, IonHeader, IonToolbar, IonTitle, IonButtons,
  IonBackButton, IonButton, IonIcon, IonCard, IonCardHeader,
  IonCardTitle, IonCardContent, IonItem, IonLabel, IonText,
  IonThumbnail, IonImg, IonFooter,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { cartOutline, trashOutline, remove, add, cardOutline } from 'ionicons/icons';
import { CartService } from 'src/app/services/cart/cart.service';
import { CartItem } from 'src/app/interfaces/cart-item.interface';
import { Strings } from 'src/app/enums/strings.enum';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.page.html',
  styleUrls: ['./cart.page.scss'],
  standalone: true,
  imports: [
    CommonModule, RouterLink,
    IonContent, IonHeader, IonToolbar, IonTitle, IonButtons,
    IonBackButton, IonButton, IonIcon, IonCard, IonCardHeader,
    IonCardTitle, IonCardContent, IonItem, IonLabel, IonText,
    IonThumbnail, IonImg, IonFooter,
  ],
})
export class CartPage {
  private cartService = inject(CartService);
  currency = Strings.currency;

  cartItems = this.cartService.items;
  totalPrice = this.cartService.totalPrice;

  constructor() {
    addIcons({ cartOutline, trashOutline, remove, add, cardOutline });
  }

  increaseQty(item: CartItem) {
    this.cartService.updateQuantity(
      item.product.id,
      item.selectedVariety.id,
      item.quantity + 1
    );
  }

  decreaseQty(item: CartItem) {
    this.cartService.updateQuantity(
      item.product.id,
      item.selectedVariety.id,
      item.quantity - 1
    );
  }

  removeItem(item: CartItem) {
    this.cartService.removeItem(item.product.id, item.selectedVariety.id);
  }
}
