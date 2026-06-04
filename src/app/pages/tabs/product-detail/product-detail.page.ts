import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule, NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonFabButton,
  IonIcon,
  IonRow,
  IonCol, IonList, IonItem, IonLabel, IonText, IonListHeader, IonAvatar, IonButton, IonFooter } from '@ionic/angular/standalone';
import { Strings } from 'src/app/enums/strings.enum';
import { Product } from 'src/app/interfaces/product.interface';
import { Seller } from 'src/app/interfaces/seller.interface';
import { Category } from 'src/app/interfaces/category.interface';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from 'src/app/services/product/product.service';
import { addIcons } from 'ionicons';
import { heartOutline, heart, shareSocialOutline, star, chatboxEllipses, call, bagHandle } from 'ionicons/icons';
import { ImageRectBoxComponent } from 'src/app/widgets/image-rect-box/image-rect-box.component';
import { VegNonvegIndicatorComponent } from 'src/app/widgets/veg-nonveg-indicator/veg-nonveg-indicator.component';
import { CartService } from 'src/app/services/cart/cart.service';
import { WishlistService } from 'src/app/services/wishlist/wishlist.service';
import { Variety } from 'src/app/interfaces/variety.interface';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.page.html',
  styleUrls: ['./product-detail.page.scss'],
  standalone: true,
  imports: [IonFooter, IonButton, IonAvatar, IonListHeader, IonText, IonLabel, IonItem, IonList, 
    IonCol,
    IonRow,
    IonIcon,
    IonFabButton,
    IonBackButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonToolbar,
    NgClass,
    ImageRectBoxComponent,
    VegNonvegIndicatorComponent
  ],
})
export class ProductDetailPage implements OnInit {
  currency = Strings.currency;
  readMore = signal<boolean>(false);
  productDetails = signal<
    (Product & { seller?: Seller; category?: Category }) | null
  >(null);
  id!: number;
  selectedVariety = signal<Variety | null>(null);

  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private cartService = inject(CartService);
  private wishlistService = inject(WishlistService);

  isWishlisted = computed(() => this.wishlistService.isWishlisted(this.id));

  constructor() {
    addIcons({heartOutline,heart,shareSocialOutline,star,chatboxEllipses,call,bagHandle,});
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    console.log(id);

    if (!id) {
      return;
    }

    this.id = parseInt(id);
    const product = this.productService.getProductById(this.id);
    console.log(product);

    if (product) {
      this.productDetails.set(product);
      const defaultVariety = product.varieties.find(v => v.is_default) || product.varieties[0];
      if (defaultVariety) {
        this.selectedVariety.set(defaultVariety);
      }
    }
  }

  selectVariety(variety: Variety) {
    this.selectedVariety.set(variety);
  }

  addToCart() {
    const product = this.productDetails();
    const variety = this.selectedVariety();
    if (product && variety) {
      this.cartService.addToCart(product, variety, 1);
    }
  }

  toggleWishlist() {
    const product = this.productDetails();
    if (product) {
      this.wishlistService.toggle(product);
    }
  }
}
