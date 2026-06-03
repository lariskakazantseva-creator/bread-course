import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-ingredients',
  templateUrl: './ingredients.html',
  styleUrls: ['./ingredients.scss'],
  standalone: false
})
export class IngredientsComponent {

  @Input() ingredientsList: { name: string, selected: boolean }[] = [];

  @Output() ingredientsChange = new EventEmitter<{ name: string, selected: boolean }[]>();

  toggleIngredient(index: number) {
    this.ingredientsList[index].selected = !this.ingredientsList[index].selected;
    this.ingredientsChange.emit(this.ingredientsList);
  }

  resetSelection() {
    this.ingredientsList.forEach(item => item.selected = false);
    this.ingredientsChange.emit(this.ingredientsList);
  }
}