import { CartItem } from './cart-item.interface';

export type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'out_for_delivery' | 'delivered';

export interface Order {
  id: string;
  items: CartItem[];
  totalPrice: number;
  deliveryAddress: string;
  paymentMethod: string;
  status: OrderStatus;
  createdAt: Date;
}
