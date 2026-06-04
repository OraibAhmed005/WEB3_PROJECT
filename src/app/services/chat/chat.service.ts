import { Injectable, signal } from '@angular/core';
import { Message } from 'src/app/interfaces/message.interface';

const AUTO_REPLIES = [
  'Thank you for reaching out! 🎂 How can we help you today?',
  'We bake fresh every morning! Our specials change daily. 🍰',
  'Custom orders are available! Please give us 48 hours notice. 🎉',
  'Our delivery hours are 9 AM – 8 PM, 7 days a week. 🚗',
  'Yes, we offer gluten-free and vegan options! Just ask. 🌱',
  'For bulk orders, please contact us at bakehouse@example.com. 📧',
  'We accept cash, card, and online payments. 💳',
  "Thanks for your message! We'll get back to you shortly. ⏰",
];

@Injectable({
  providedIn: 'root',
})
export class ChatService {
  private _messages = signal<Message[]>([
    {
      id: '0',
      text: "Hello! 👋 Welcome to BakeHouse. How can we help you today?",
      sender: 'bakery',
      timestamp: new Date(),
    },
  ]);

  messages = this._messages.asReadonly();

  sendMessage(text: string) {
    const userMsg: Message = {
      id: Date.now().toString(),
      text,
      sender: 'user',
      timestamp: new Date(),
    };
    this._messages.update((msgs) => [...msgs, userMsg]);

    // Simulate auto-reply after 1 second
    setTimeout(() => {
      const replyText =
        AUTO_REPLIES[Math.floor(Math.random() * AUTO_REPLIES.length)];
      const reply: Message = {
        id: (Date.now() + 1).toString(),
        text: replyText,
        sender: 'bakery',
        timestamp: new Date(),
      };
      this._messages.update((msgs) => [...msgs, reply]);
    }, 1000);
  }
}
