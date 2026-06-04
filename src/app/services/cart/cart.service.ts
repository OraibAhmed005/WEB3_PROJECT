import { Injectable, signal, computed } from '@angular/core';
import { CartItem } from 'src/app/interfaces/cart-item.interface';
import { Product } from 'src/app/interfaces/product.interface';
import { Variety } from 'src/app/interfaces/variety.interface';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private _items = signal<CartItem[]>(this.loadFromStorage());

  items = this._items.asReadonly();

  totalCount = computed(() =>
    this._items().reduce((sum, item) => sum + item.quantity, 0)
  );

  totalPrice = computed(() =>
    this._items().reduce(
      (sum, item) => sum + item.selectedVariety.price * item.quantity,
      0
    )
  );

  addToCart(product: Product, variety: Variety, quantity = 1) {
    const current = this._items();
    const existingIndex = current.findIndex(
      (i) => i.product.id === product.id && i.selectedVariety.id === variety.id
    );

    if (existingIndex >= 0) {
      const updated = [...current];
      updated[existingIndex] = {
        ...updated[existingIndex],
        quantity: updated[existingIndex].quantity + quantity,
      };
      this._items.set(updated);
    } else {
      this._items.set([...current, { product, selectedVariety: variety, quantity }]);
    }
    this.saveToStorage();
  }

  updateQuantity(productId: number, varietyId: number, quantity: number) {
    if (quantity <= 0) {
      this.removeItem(productId, varietyId);
      return;
    }
    this._items.update((items) =>
      items.map((i) =>
        i.product.id === productId && i.selectedVariety.id === varietyId
          ? { ...i, quantity }
          : i
      )
    );
    this.saveToStorage();
  }

  removeItem(productId: number, varietyId: number) {
    this._items.update((items) =>
      items.filter(
        (i) => !(i.product.id === productId && i.selectedVariety.id === varietyId)
      )
    );
    this.saveToStorage();
  }

  clearCart() {
    this._items.set([]);
    this.saveToStorage();
  }

  private saveToStorage() {
    localStorage.setItem('bakery_cart', JSON.stringify(this._items()));
  }

  private loadFromStorage(): CartItem[] {
    try {
      const data = localStorage.getItem('bakery_cart');
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }
}
