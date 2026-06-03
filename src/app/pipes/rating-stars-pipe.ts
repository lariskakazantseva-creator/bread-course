import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'ratingStars',
  standalone: false
})
export class RatingStarsPipe implements PipeTransform {
  
  transform(value: number): string {
    if (!value && value !== 0) return '☆☆☆☆☆';
    
    const starCount = Math.round(value * 5);
    const fullStar = '★';
    const emptyStar = '☆';
    
    return fullStar.repeat(starCount) + emptyStar.repeat(5 - starCount);
  }
}