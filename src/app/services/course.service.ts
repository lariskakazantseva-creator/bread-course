import { Injectable } from '@angular/core';

// Интерфейс - описывает структуру курса
export interface Course {
  id: number;
  title: string;
  description: string;
  duration: string;
  level: string;
  price: number;
  isAvailable: boolean;
  studentsCount: number;
  rating: number;
}

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  
  // Массив с данными о курсах
  private courses: Course[] = [
    {
      id: 1,
      title: 'Базовый курс по выпечке хлеба',
      description: 'Научитесь печь простой белый хлеб с нуля',
      duration: '4 недели',
      level: 'beginner',
      price: 2990,
      isAvailable: true,
      studentsCount: 245,
      rating: 4.5
    },
    {
      id: 2,
      title: 'Ржаной хлеб на закваске',
      description: 'Освойте искусство выпечки ржаного хлеба',
      duration: '6 недель',
      level: 'intermediate',
      price: 4990,
      isAvailable: true,
      studentsCount: 128,
      rating: 4.8
    },
    {
      id: 3,
      title: 'Французская выпечка: багеты и круассаны',
      description: 'Секреты хрустящей корочки и слоеного теста',
      duration: '8 недель',
      level: 'advanced',
      price: 7990,
      isAvailable: false,
      studentsCount: 67,
      rating: 4.9
    },
    {
      id: 4,
      title: 'Хлеб без глютена',
      description: 'Рецепты для тех, кто заботится о здоровье',
      duration: '5 недель',
      level: 'intermediate',
      price: 5990,
      isAvailable: true,
      studentsCount: 89,
      rating: 4.3
    },
    {
      id: 5,
      title: 'Десерты из теста',
      description: 'Сладкая выпечка для всей семьи',
      duration: '4 недели',
      level: 'beginner',
      price: 3490,
      isAvailable: true,
      studentsCount: 156,
      rating: 4.6
    }
  ];

  // Метод, который возвращает все курсы
  getAllCourses(): Course[] {
    return this.courses;
  }

  // Метод, который возвращает только доступные курсы
  getAvailableCourses(): Course[] {
    return this.courses.filter(course => course.isAvailable);
  }

  // Метод, который возвращает курсы по уровню сложности
  getCoursesByLevel(level: string): Course[] {
    if (level === 'all') {
      return this.courses;
    }
    return this.courses.filter(course => course.level === level);
  }

  // Метод, который возвращает один курс по id
  getCourseById(id: number): Course | undefined {
    return this.courses.find(course => course.id === id);
  }

  // Метод, который возвращает количество курсов
  getTotalCount(): number {
    return this.courses.length;
  }
}