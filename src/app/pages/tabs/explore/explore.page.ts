import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  IonContent, IonHeader, IonToolbar, IonTitle, IonIcon,
  IonCard, IonItem, IonAvatar, IonLabel, IonText, IonButton,
  IonListHeader,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { location, radioButtonOn, star, chevronForward } from 'ionicons/icons';
import { sellers } from 'src/app/dummy-data/sellers';

@Component({
  selector: 'app-explore',
  templateUrl: './explore.page.html',
  styleUrls: ['./explore.page.scss'],
  standalone: true,
  imports: [
    CommonModule, RouterLink,
    IonContent, IonHeader, IonToolbar, IonTitle, IonIcon,
    IonCard, IonItem, IonAvatar, IonLabel, IonText, IonButton,
    IonListHeader,
  ],
})
export class ExplorePage {
  sellers = sellers.filter(s => s.type === 'Business');

  constructor() {
    addIcons({ location, radioButtonOn, star, chevronForward });
  }

  // Helper functions for the simulated map
  getRandomPos() {
    return Math.floor(Math.random() * 60) + 20; // Random position between 20% and 80%
  }

  getRandomDistance() {
    return (Math.random() * 4 + 0.5).toFixed(1); // Random distance 0.5 - 4.5 km
  }
}
