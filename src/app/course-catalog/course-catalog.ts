import { Component, OnInit } from '@angular/core';
import { CourseService, Course } from '../services/course.service';

@Component({
  selector: 'app-course-catalog',
  templateUrl: './course-catalog.html',
  styleUrls: ['./course-catalog.scss'],
  standalone: false
})
export class CourseCatalogComponent implements OnInit {
  
  courses: Course[] = [];
  filteredCourses: Course[] = [];
  selectedLevel: string = 'all';
  totalCount: number = 0;
  
  // Внедряем сервис через конструктор
  constructor(private courseService: CourseService) { }
  
  ngOnInit(): void {
    // Получаем данные из сервиса
    this.courses = this.courseService.getAllCourses();
    this.filteredCourses = this.courses;
    this.totalCount = this.courseService.getTotalCount();
  }
  
  // Фильтрация по уровню
  filterByLevel(level: string): void {
    this.selectedLevel = level;
    this.filteredCourses = this.courseService.getCoursesByLevel(level);
  }
  
  // Показать только доступные курсы
  showOnlyAvailable(): void {
    this.filteredCourses = this.courseService.getAvailableCourses();
    this.selectedLevel = 'all';
  }
  
  // Сбросить фильтр
  resetFilter(): void {
    this.filteredCourses = this.courses;
    this.selectedLevel = 'all';
  }
  
  // Получить название уровня
  getLevelText(level: string): string {
    switch(level) {
      case 'beginner': return 'Начальный';
      case 'intermediate': return 'Средний';
      case 'advanced': return 'Продвинутый';
      default: return '';
    }
  }
  
  // Получить цвет рейтинга
  getRatingColor(rating: number): string {
    if (rating >= 4.7) return '#4CAF50';
    if (rating >= 4.0) return '#2196F3';
    return '#FF9800';
  }
}