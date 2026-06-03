import { Component } from '@angular/core';

@Component({
  selector: 'app-courses-list',
  templateUrl: './courses-list.html',
  styleUrls: ['./courses-list.scss'],
  standalone: false
})
export class CoursesList {
  courses = [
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

  selectedLevel: string = 'all';
  viewMode: string = 'grid';
  showOnlyAvailable: boolean = false;

  getAvailableCount(): number {
    return this.courses.filter(c => c.isAvailable).length;
  }

  getCountByLevel(level: string): number {
    return this.courses.filter(c => c.level === level).length;
  }

  getFilteredCourses() {
    let filtered = this.courses;
    
    if (this.selectedLevel !== 'all') {
      filtered = filtered.filter(course => course.level === this.selectedLevel);
    }
    
    if (this.showOnlyAvailable) {
      filtered = filtered.filter(course => course.isAvailable);
    }
    
    return filtered;
  }

  setViewMode(mode: string) {
    this.viewMode = mode;
  }

  getRatingColor(rating: number): string {
    if (rating >= 4.7) return '#4CAF50';
    if (rating >= 4.0) return '#2196F3';
    return '#FF9800';
  }

  getLevelClass(level: string): string {
    if (level === 'beginner') return 'level-beginner';
    if (level === 'intermediate') return 'level-intermediate';
    if (level === 'advanced') return 'level-advanced';
    return '';
  }

  getLevelText(level: string): string {
    if (level === 'beginner') return 'Начальный';
    if (level === 'intermediate') return 'Средний';
    if (level === 'advanced') return 'Продвинутый';
    return '';
  }
}
