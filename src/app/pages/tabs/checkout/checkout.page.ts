import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
  IonContent, IonHeader, IonToolbar, IonTitle, IonButtons,
  IonBackButton, IonButton, IonIcon, IonCard, IonItem,
  IonLabel, IonText, IonFooter, IonListHeader, IonTextarea,
  IonList, IonRadioGroup, IonRadio,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { locationOutline, cashOutline, cardOutline, bagCheckOutline, checkmarkCircle } from 'ionicons/icons';
import { CartService } from 'src/app/services/cart/cart.service';
import { OrderService } from 'src/app/services/order/order.service';
import { Strings } from 'src/app/enums/strings.enum';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.page.html',
  styleUrls: ['./checkout.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterLink,
    IonContent, IonHeader, IonToolbar, IonTitle, IonButtons,
    IonBackButton, IonButton, IonIcon, IonCard, IonItem,
    IonLabel, IonText, IonFooter, IonListHeader, IonTextarea,
    IonList, IonRadioGroup, IonRadio,
  ],
})
export class CheckoutPage {
  cartService = inject(CartService);
  private orderService = inject(OrderService);

  currency = Strings.currency;
  address = '';
  paymentMethod = 'cod';
  orderPlaced = signal(false);

  constructor() {
    addIcons({ locationOutline, cashOutline, cardOutline, bagCheckOutline, checkmarkCircle });
  }

  placeOrder() {
    if (!this.address || this.cartService.items().length === 0) return;

    this.orderService.placeOrder(
      this.cartService.items(),
      this.cartService.totalPrice(),
      this.address,
      this.paymentMethod
    );

    this.cartService.clearCart();
    this.orderPlaced.set(true);
  }

  resetCheckout() {
    this.orderPlaced.set(false);
    this.address = '';
  }
}
