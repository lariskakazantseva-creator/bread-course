import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { IngredientsComponent } from '../ingredients/ingredients';

@Component({
  selector: 'app-recipe',
  templateUrl: './recipe.html',
  styleUrls: ['./recipe.scss'],
  standalone: false
})
export class RecipeComponent implements AfterViewInit {
  
  
  recipeTitle: string = 'Классический хлеб';
  
  ingredients = [
    { name: 'Мука пшеничная', selected: false, effect: { temp: 200, time: 30, advice: 'Используйте муку высшего сорта' } },
    { name: 'Мука ржаная', selected: false, effect: { temp: 220, time: 40, advice: 'Ржаной хлеб требует более высокой температуры' } },
    { name: 'Дрожжи свежие', selected: false, effect: { temp: 200, time: 30, advice: 'Свежие дрожжи дают лучший аромат' } },
    { name: 'Закваска', selected: false, effect: { temp: 210, time: 45, advice: 'Хлеб на закваске печется дольше' } },
    { name: 'Семечки/Орехи', selected: false, effect: { temp: 190, time: 35, advice: 'Добавьте семечки перед выпечкой' } },
    { name: 'Сыр', selected: false, effect: { temp: 200, time: 30, advice: 'Сыр добавит пикантности' } }
  ];
 
  temperature: number = 200;
  bakingTime: number = 30;
  advice: string = 'Классический режим выпечки';
 
  @ViewChild(IngredientsComponent) ingredientsComponent!: IngredientsComponent;
  @ViewChild('recipeTitleInput') titleInput!: any;
  
  updateRecommendations(selectedIngredients: { name: string, selected: boolean }[]) {
    let temp = 200;
    let time = 30;
    let advices: string[] = [];

    selectedIngredients.forEach(ingredient => {
      if (ingredient.selected) {
        const effect = this.ingredients.find(i => i.name === ingredient.name)?.effect;
        if (effect) {
          temp = effect.temp;
          time = effect.time;
          advices.push(effect.advice);
        }
      }
    });
    
    if (advices.length > 1) {
      this.advice = advices.join(' + ');
    } else if (advices.length === 1) {
      this.advice = advices[0];
    } else {
      this.advice = 'Классический режим выпечки';
    }
    
    this.temperature = temp;
    this.bakingTime = time;
  }

  updateTitle() {
    if (this.titleInput && this.titleInput.nativeElement.value) {
      this.recipeTitle = this.titleInput.nativeElement.value;
    }
  }
  
  showSelectedIngredients() {
    const selected = this.ingredients.filter(i => i.selected).map(i => i.name);
    if (selected.length > 0) {
      alert(`Выбрано: ${selected.join(', ')}`);
    } else {
      alert('Ингредиенты не выбраны');
    }
  }
  
  ngAfterViewInit() {
    console.log('Компонент загружен, ViewChild работает');
  }
}