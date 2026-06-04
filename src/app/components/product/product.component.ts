import { VegNonvegIndicatorComponent } from './../../widgets/veg-nonveg-indicator/veg-nonveg-indicator.component';
import { Component, input, computed, inject, OnInit } from '@angular/core';
import { Strings } from 'src/app/enums/strings.enum';
import { Product } from 'src/app/interfaces/product.interface';
import {
  IonCard,
  IonThumbnail,
  IonImg,
  IonItem,
  IonLabel,
  IonText,
  IonIcon,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { heart, star, heartOutline } from 'ionicons/icons';
import { RouterLink } from '@angular/router';
import { WishlistService } from 'src/app/services/wishlist/wishlist.service';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss'],
  imports: [
    IonCard,
    IonThumbnail,
    IonImg,
    IonItem,
    IonLabel,
    IonText,
    IonIcon,
    VegNonvegIndicatorComponent,
    RouterLink
  ],
})
export class ProductComponent implements OnInit {
  item = input<Product>();
  currency = Strings.currency;
  private wishlistService = inject(WishlistService);

  isWishlisted = computed(() => {
    const product = this.item();
    return product ? this.wishlistService.isWishlisted(product.id) : false;
  });

  constructor() {
    addIcons({
      star,
      heart,
      heartOutline
    });
  }

  toggleWishlist(event: Event) {
    event.stopPropagation();
    event.preventDefault();
    const product = this.item();
    if (product) {
      this.wishlistService.toggle(product);
    }
  }

  ngOnInit() {}
}
