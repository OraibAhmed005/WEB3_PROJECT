import { Component, inject, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonHeader, IonToolbar, IonTitle, IonFooter,
  IonItem, IonInput, IonButton, IonIcon, IonAvatar,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { send } from 'ionicons/icons';
import { ChatService } from 'src/app/services/chat/chat.service';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.page.html',
  styleUrls: ['./chat.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonHeader, IonToolbar, IonTitle, IonFooter,
    IonItem, IonInput, IonButton, IonIcon, IonAvatar,
  ],
})
export class ChatPage implements AfterViewChecked {
  @ViewChild('chatContent') chatContent!: IonContent;
  chatService = inject(ChatService);
  newMessage = '';

  constructor() {
    addIcons({ send });
  }

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  sendMessage() {
    if (this.newMessage.trim()) {
      this.chatService.sendMessage(this.newMessage.trim());
      this.newMessage = '';
      setTimeout(() => this.scrollToBottom(), 100);
    }
  }

  scrollToBottom() {
    if (this.chatContent) {
      this.chatContent.scrollToBottom(300);
    }
  }
}
