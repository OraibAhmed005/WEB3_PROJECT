import { ListHeadingComponent } from './../../../components/list-heading/list-heading.component';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonItem,
  IonLabel,
  IonIcon,
  IonButton,
  IonBadge,
  IonText,
  IonRow,
  IonCol,
  IonSearchbar,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  chevronDownOutline,
  location,
  cart,
  notifications,
  options,
} from 'ionicons/icons';
import { BannerComponent } from "../../../components/banner/banner.component";
import { CartService } from 'src/app/services/cart/cart.service';
import { ProductService } from 'src/app/services/product/product.service';
import { CategoryService } from 'src/app/services/category/category.service';
import { Product } from 'src/app/interfaces/product.interface';
import { Category } from 'src/app/interfaces/category.interface';
import { Banner } from 'src/app/interfaces/banner.interface';
import { BannerService } from 'src/app/services/banner/banner.service';
import { CategoriesComponent } from 'src/app/components/categories/categories.component';
import { ProductListHorizontalComponent } from 'src/app/components/product-list-horizontal/product-list-horizontal.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    IonSearchbar,
    IonCol,
    IonRow,
    IonText,
    IonButton,
    IonIcon,
    IonLabel,
    IonBadge,
    IonItem,
    IonContent,
    IonHeader,
    IonToolbar,
    ListHeadingComponent,
    BannerComponent,
    CategoriesComponent,
    ProductListHorizontalComponent
],
})
export class HomePage implements OnInit {

  searchQuery = signal<string>('');
  selectedCategoryId = signal<number | null>(null);

  banners = computed<Banner[]>(() => this.bannerService.getBanners());
  categories = computed<Category[]>(() => this.categoryService.getCategories());
  
  products = computed<Product[]>(() => {
    let allProducts = this.productService.getProducts();
    const query = this.searchQuery().toLowerCase();
    const catId = this.selectedCategoryId();

    if (query) {
      allProducts = allProducts.filter(p => p.name.toLowerCase().includes(query));
    }
    if (catId) {
      allProducts = allProducts.filter(p => p.category_id === catId);
    }
    return allProducts;
  });

  onSearch(event: any) {
    this.searchQuery.set(event.detail.value || '');
  }

  onCategorySelect(categoryId: number) {
    if (this.selectedCategoryId() === categoryId) {
      this.selectedCategoryId.set(null); // deselect if already selected
    } else {
      this.selectedCategoryId.set(categoryId);
    }
  }

  private bannerService = inject(BannerService);
  private categoryService = inject(CategoryService);
  private productService = inject(ProductService);
  cartService = inject(CartService);

  constructor() {
    addIcons({ location, chevronDownOutline, cart, notifications, options });
  }

  ngOnInit() {}
}
