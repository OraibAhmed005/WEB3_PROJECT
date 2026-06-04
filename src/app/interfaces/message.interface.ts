export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bakery';
  timestamp: Date;
}
