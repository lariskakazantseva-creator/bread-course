import { Component, Input, ContentChild, ElementRef, AfterContentInit } from '@angular/core';

@Component({
  selector: 'app-instructions',
  templateUrl: './instructions.html',
  styleUrls: ['./instructions.scss'],
  standalone: false
})
export class InstructionsComponent implements AfterContentInit {

  @Input() temperature: number = 200;
  @Input() bakingTime: number = 30;
  @Input() advice: string = '';
  
  @ContentChild('customNote') customNote!: ElementRef;
  
  ngAfterContentInit() {
    if (this.customNote) {
      console.log('Особая заметка найдена!');
    }
  }
}