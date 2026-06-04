import { Injectable, signal } from '@angular/core';
import { Order, OrderStatus } from 'src/app/interfaces/order.interface';
import { CartItem } from 'src/app/interfaces/cart-item.interface';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  private _orders = signal<Order[]>(this.loadFromStorage());

  orders = this._orders.asReadonly();

  placeOrder(
    items: CartItem[],
    totalPrice: number,
    deliveryAddress: string,
    paymentMethod: string
  ): Order {
    const newOrder: Order = {
      id: 'ORD-' + Date.now(),
      items: [...items],
      totalPrice,
      deliveryAddress,
      paymentMethod,
      status: 'confirmed',
      createdAt: new Date(),
    };
    this._orders.update((orders) => [newOrder, ...orders]);
    this.saveToStorage();
    return newOrder;
  }

  getStatusLabel(status: OrderStatus): string {
    const labels: Record<OrderStatus, string> = {
      pending: 'Pending',
      confirmed: 'Confirmed',
      preparing: 'Preparing',
      out_for_delivery: 'Out for Delivery',
      delivered: 'Delivered',
    };
    return labels[status];
  }

  getStatusColor(status: OrderStatus): string {
    const colors: Record<OrderStatus, string> = {
      pending: 'warning',
      confirmed: 'primary',
      preparing: 'tertiary',
      out_for_delivery: 'secondary',
      delivered: 'success',
    };
    return colors[status];
  }

  private saveToStorage() {
    localStorage.setItem('bakery_orders', JSON.stringify(this._orders()));
  }

  private loadFromStorage(): Order[] {
    try {
      const data = localStorage.getItem('bakery_orders');
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }
}
