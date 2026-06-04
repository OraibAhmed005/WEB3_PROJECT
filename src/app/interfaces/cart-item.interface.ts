import { Product } from './product.interface';
import { Variety } from './variety.interface';

export interface CartItem {
  product: Product;
  selectedVariety: Variety;
  quantity: number;
}
