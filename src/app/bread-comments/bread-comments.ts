import { Component } from '@angular/core';

@Component({
  selector: 'app-bread-comments',
  templateUrl: './bread-comments.html',
  styleUrls: ['./bread-comments.scss'],
  standalone: false
})
export class BreadComments {

  pageTitle: string = 'Комментарии о выпечке хлеба';
  currentUser: string = 'Хлебопек';
  
  // Для привязки свойства элемента DOM
  inputPlaceholder: string = 'Напишите комментарий...';
  
  // Для двусторонней привязки
  newComment: string = '';
  
  // Для привязки к атрибуту HTML
  maxCommentLength: number = 200;
  
  // Для привязки к классу CSS
  isAdmin: boolean = true; // Хлебопек - администратор
  
  // Для привязки к стилю
  adminColor: string = '#8b4513'; // Коричневый цвет для админа
  normalColor: string = '#333'; // Обычный цвет

  comments: Array<{
    id: number;
    user: string;
    text: string;
    time: Date;
    likes: number;
  }> = [
    {
      id: 1,
      user: 'Анна',
      text: 'Сегодня испекла первый хлеб по рецепту с курса!',
      time: new Date(2026, 2, 17, 10, 30),
      likes: 5
    },
    {
      id: 2,
      user: 'Петр',
      text: 'А у меня закваска никак не получается...',
      time: new Date(2026, 2, 17, 11, 15),
      likes: 2
    },
    {
      id: 3,
      user: 'Мария',
      text: 'Ребята, попробуйте добавить семечки - очень вкусно!',
      time: new Date(2026, 2, 17, 12, 0),
      likes: 8
    }
  ];
  
  private nextId: number = 4;

  // Привязка метода к событию (клик)
  addComment(): void {
    if (this.newComment.trim()) {
      this.comments.unshift({
        id: this.nextId++,
        user: this.currentUser,
        text: this.newComment,
        time: new Date(),
        likes: 0
      });
      this.newComment = '';
    }
  }
  
  // Привязка метода к событию (клик)
  likeComment(id: number): void {
    const comment = this.comments.find(c => c.id === id);
    if (comment) {
      comment.likes++;
    }
  }
  
  // Привязка метода к событию (клик)
  deleteComment(id: number): void {
    this.comments = this.comments.filter(c => c.id !== id);
  }
  
  // Метод для форматирования времени
  formatTime(date: Date): string {
    return `${date.getHours()}:${date.getMinutes().toString().padStart(2, '0')}`;
  }
}