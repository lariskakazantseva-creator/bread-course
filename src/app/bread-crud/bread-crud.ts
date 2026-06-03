import { Component, OnInit } from '@angular/core';
import { ApiService, BreadItem } from '../services/api';

// В компоненте (если standalone) нужно добавить в imports
// Но у нас компонент в модуле, поэтому добавляем в app-module.ts

// Расширяем интерфейс для демонстрации pipes
export interface BreadItemExtended extends BreadItem {
  createdDate: Date;      // дата создания (для DatePipe)
  rating: number;         // рейтинг в процентах (для PercentPipe)
  isGlutenFree: boolean;  // безглютеновый (для отображения булева значения)
  shortDescription: string; // короткое описание (для SlicePipe)
}

@Component({
  selector: 'app-bread-crud',
  templateUrl: './bread-crud.html',
  styleUrls: ['./bread-crud.scss'], 
  standalone: false
})
export class BreadCrudComponent implements OnInit {
  
  // ============================================
  // ДАННЫЕ ДЛЯ ДЕМОНСТРАЦИИ PIPES
  // ============================================
  
  // Текущая дата для демонстрации DatePipe
  currentDate: Date = new Date();
  
  // Пример числа для DecimalPipe
  piNumber: number = 3.14159265359;
  
  // Пример для цепочки pipes
  longText: string = 'Это очень длинный текст для демонстрации работы цепочки pipes в Angular. Сначала обрежем его через SlicePipe, а потом переведем в верхний регистр.';
  
  // Пример для PercentPipe
  percentExample: number = 0.85;
  
  // Пример для CurrencyPipe
  currencyExample: number = 1250;
  
  // Пример для UpperCase/LowerCase
  caseExample: string = 'Французский Багет';
  
  // Пример для SlicePipe
  sliceExample: string = 'Французский багет - традиционный хлеб с хрустящей корочкой';
  
  // ============================================
  // ДАННЫЕ ДЛЯ РЕЦЕПТОВ (с дополнительными полями)
  // ============================================
  
  breads: BreadItemExtended[] = [];
  
  newBread = {
    name: '',
    description: '',
    price: 0,
    country: '',
    imageUrl: '',
    rating: 85,
    isGlutenFree: false
  };
  
  // ============================================
  // ФЛАГИ СОСТОЯНИЯ
  // ============================================
  
  isLoading: boolean = false;
  isLoadingAdd: boolean = false;
  errorMessage: string = '';
  formSubmitted: boolean = false;
  
  // ============================================
  // КОНСТРУКТОР
  // ============================================
  
  constructor(private apiService: ApiService) { }
  
  // ============================================
  // ngOnInit - ЗАГРУЗКА ДАННЫХ ПРИ СТАРТЕ
  // ============================================
  
  ngOnInit(): void {
    this.loadDemoData();
  }
  
  // ============================================
  // ЗАГРУЗКА ДЕМО-ДАННЫХ (ДЛЯ PIPES)
  // ============================================
  
  loadDemoData(): void {
    this.breads = [
      {
        id: '1',
        name: 'Французский багет',
        description: 'Традиционный французский хлеб с хрустящей корочкой. Идеально подходит для завтрака с маслом и джемом.',
        shortDescription: 'Хрустящий багет',
        price: 250,
        country: 'Франция',
        imageUrl: '',
        createdDate: new Date(2024, 0, 15),  // 15 января 2024
        rating: 0.95,                         // 95%
        isGlutenFree: false
      },
      {
        id: '2',
        name: 'Итальянская чиабатта',
        description: 'Мягкий итальянский хлеб с оливковым маслом и травами. Отлично сочетается с пастой и салатами.',
        shortDescription: 'Мягкая чиабатта',
        price: 320,
        country: 'Италия',
        imageUrl: '',
        createdDate: new Date(2024, 1, 20),  // 20 февраля 2024
        rating: 0.88,                         // 88%
        isGlutenFree: false
      },
      {
        id: '3',
        name: 'Немецкий ржаной хлеб',
        description: 'Плотный и ароматный хлеб на закваске. Богат клетчаткой и полезными микроэлементами.',
        shortDescription: 'Плотный ржаной',
        price: 280,
        country: 'Германия',
        imageUrl: '',
        createdDate: new Date(2024, 2, 10),  // 10 марта 2024
        rating: 0.92,                         // 92%
        isGlutenFree: false
      },
      {
        id: '4',
        name: 'Безглютеновый хлеб',
        description: 'Специальный хлеб для людей с непереносимостью глютена. На основе рисовой и кукурузной муки.',
        shortDescription: 'Безглютеновый',
        price: 450,
        country: 'Россия',
        imageUrl: '',
        createdDate: new Date(2024, 3, 5),   // 5 апреля 2024
        rating: 0.87,                         // 87%
        isGlutenFree: true
      },
      {
        id: '5',
        name: 'Армянский лаваш',
        description: 'Тонкий и мягкий лаваш, который можно использовать для шаурмы, роллов или как замену хлебу.',
        shortDescription: 'Тонкий лаваш',
        price: 150,
        country: 'Армения',
        imageUrl: '',
        createdDate: new Date(2024, 4, 12),  // 12 мая 2024
        rating: 0.91,                         // 91%
        isGlutenFree: false
      }
    ];
  }
  
  // ============================================
  // GET - ЗАГРУЗКА ДАННЫХ С СЕРВЕРА
  // ============================================
  
  loadAllBreads(): void {
    this.isLoading = true;
    this.errorMessage = '';
    
    this.apiService.getAllBreads().subscribe({
      next: (data: any) => {
        // Преобразуем данные из API в наш формат
        this.breads = data.slice(0, 5).map((item: any, index: number) => ({
          id: item.id.toString(),
          name: item.title || 'Название',
          description: item.body || 'Описание',
          shortDescription: (item.body || '').substring(0, 30),
          price: Math.floor(Math.random() * 500) + 100,
          country: ['Франция', 'Италия', 'Германия', 'Россия', 'Армения'][index % 5],
          imageUrl: '',
          createdDate: new Date(2024, index, index + 1),
          rating: 0.7 + Math.random() * 0.25,
          isGlutenFree: index % 3 === 0
        }));
        this.isLoading = false;
      },
      error: (error: any) => {
        console.error('Ошибка загрузки:', error);
        this.errorMessage = 'Не удалось загрузить данные.';
        this.isLoading = false;
      }
    });
  }
  
  // ============================================
  // POST - ДОБАВЛЕНИЕ НОВОГО РЕЦЕПТА
  // ============================================
  
  addBread(): void {
    this.formSubmitted = true;
    
    // Проверка заполнения полей
    if (!this.newBread.name || !this.newBread.description || this.newBread.price <= 0 || !this.newBread.country) {
      console.log('Не все поля заполнены');
      return;
    }
    
    console.log('📤 Отправка POST-запроса на сервер:', this.newBread);
    this.isLoadingAdd = true;
    
    // Создаем новый рецепт с дополнительными полями
    const newItem: BreadItemExtended = {
      id: Date.now().toString(),
      name: this.newBread.name,
      description: this.newBread.description,
      shortDescription: this.newBread.description.substring(0, 30),
      price: this.newBread.price,
      country: this.newBread.country,
      imageUrl: '',
      createdDate: new Date(),
      rating: this.newBread.rating / 100,
      isGlutenFree: this.newBread.isGlutenFree
    };
    
    // Отправляем POST-запрос через сервис
    this.apiService.addBread(this.newBread).subscribe({
      next: (response: any) => {
        console.log('✅ POST-запрос выполнен. Ответ сервера:', response);
        
        // Добавляем рецепт в список
        this.breads.unshift(newItem);
        
        // Очищаем форму
        this.newBread = {
          name: '',
          description: '',
          price: 0,
          country: '',
          imageUrl: '',
          rating: 85,
          isGlutenFree: false
        };
        this.formSubmitted = false;
        this.isLoadingAdd = false;
        
        alert('Рецепт успешно добавлен!');
      },
      error: (error: any) => {
        console.log('❌ Ошибка POST-запроса:', error);
        this.errorMessage = 'Не удалось отправить запрос на добавление.';
        this.isLoadingAdd = false;
      }
    });
  }
  
  // ============================================
  // DELETE - УДАЛЕНИЕ РЕЦЕПТА
  // ============================================
  
  deleteBread(id: string): void {
    if (confirm('Вы уверены, что хотите удалить этот рецепт?')) {
      console.log('📤 Отправка DELETE-запроса на сервер, id:', id);
      
      this.apiService.deleteBread(id).subscribe({
        next: () => {
          console.log('✅ DELETE-запрос выполнен');
          this.breads = this.breads.filter(bread => bread.id !== id);
        },
        error: (error: any) => {
          console.log('❌ Ошибка DELETE-запроса:', error);
          this.errorMessage = 'Не удалось удалить запись.';
        }
      });
    }
  }
  
  // ============================================
  // ОБНОВЛЕНИЕ СПИСКА
  // ============================================
  
  refreshList(): void {
    this.loadAllBreads();
  }
  
  // ============================================
  // ВСПОМОГАТЕЛЬНЫЕ МЕТОДЫ
  // ============================================
  
  getPriceClass(price: number): string {
    if (price < 300) return 'price-cheap';
    if (price < 600) return 'price-medium';
    return 'price-expensive';
  }
  
  // Для кастомного pipe (если нужно будет использовать в шаблоне)
  getRatingStars(rating: number): string {
    const starCount = Math.round(rating * 5);
    return '★'.repeat(starCount) + '☆'.repeat(5 - starCount);
  }
}