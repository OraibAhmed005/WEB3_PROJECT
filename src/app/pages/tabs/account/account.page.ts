import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from 'src/app/services/order/order.service';
import { Strings } from 'src/app/enums/strings.enum';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonHeader, IonToolbar, IonTitle, IonAvatar,
  IonItem, IonLabel, IonList, IonListHeader, IonBadge, IonIcon,
  IonButton, IonCard, IonCardContent, IonText, IonRow, IonCol
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { receiptOutline, personOutline, settingsOutline, logOutOutline, locationOutline, chevronForwardOutline } from 'ionicons/icons';

@Component({
  selector: 'app-account',
  templateUrl: './account.page.html',
  styleUrls: ['./account.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonHeader, IonToolbar, IonTitle, IonAvatar,
    IonItem, IonLabel, IonList, IonListHeader, IonBadge, IonIcon,
    IonButton, IonCard, IonCardContent, IonText, IonRow, IonCol
  ]
})
export class AccountPage {
  orderService = inject(OrderService);
  currency = Strings.currency;

  userProfile = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 234 567 8900',
    address: '123 Sweet Street, Dessert City',
    image: 'assets/imgs/user.jpg' // Assuming a placeholder or just use an icon
  };

  constructor() {
    addIcons({ receiptOutline, personOutline, settingsOutline, logOutOutline, locationOutline, chevronForwardOutline });
  }
}
