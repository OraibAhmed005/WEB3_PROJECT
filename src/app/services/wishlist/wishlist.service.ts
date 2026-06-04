import { Injectable, signal, computed } from '@angular/core';
import { Product } from 'src/app/interfaces/product.interface';

@Injectable({
  providedIn: 'root',
})
export class WishlistService {
  private _items = signal<Product[]>(this.loadFromStorage());

  items = this._items.asReadonly();

  count = computed(() => this._items().length);

  isWishlisted(productId: number): boolean {
    return this._items().some((p) => p.id === productId);
  }

  toggle(product: Product) {
    if (this.isWishlisted(product.id)) {
      this._items.update((items) => items.filter((p) => p.id !== product.id));
    } else {
      this._items.update((items) => [...items, product]);
    }
    this.saveToStorage();
  }

  remove(productId: number) {
    this._items.update((items) => items.filter((p) => p.id !== productId));
    this.saveToStorage();
  }

  private saveToStorage() {
    localStorage.setItem('bakery_wishlist', JSON.stringify(this._items()));
  }

  private loadFromStorage(): Product[] {
    try {
      const data = localStorage.getItem('bakery_wishlist');
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }
}
