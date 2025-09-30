
export interface Drink {
  name: string;
  price: number;
  notes?: string;
}

export interface MenuCategory {
  category: string;
  items: Drink[];
}

export interface Topping {
  name: string;
  price: number;
}

export interface Order {
  id: string;
  studentName: string;
  drink: Drink;
  sweetness: string;
  iceLevel: string;
  toppings: Topping[];
  totalPrice: number;
  timestamp: string;
}

export interface OrderSummaryItem {
  drinkName: string;
  options: string;
  quantity: number;
  pricePerItem: number;
  subtotal: number;
}
