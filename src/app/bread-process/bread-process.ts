import { 
  Component, 
  Input, 
  OnInit, 
  OnChanges, 
  DoCheck, 
  AfterViewInit, 
  AfterViewChecked, 
  AfterContentInit, 
  AfterContentChecked,
  SimpleChanges
} from '@angular/core';

@Component({
  selector: 'app-bread-process',
  templateUrl: './bread-process.html',
  styleUrls: ['./bread-process.scss'],
  standalone: false
})
export class BreadProcessComponent implements 
  OnInit, 
  OnChanges, 
  DoCheck, 
  AfterViewInit, 
  AfterViewChecked, 
  AfterContentInit, 
  AfterContentChecked {
 
  @Input() breadType: string = 'Белый хлеб';

  calls: string[] = [];


  ngOnChanges(changes: SimpleChanges) {
    this.addCall('1. ngOnChanges - данные изменились');
  }
  
  ngOnInit() {
    this.addCall('2. ngOnInit - компонент создан');
  }
  
  ngDoCheck() {
    this.addCall('3. ngDoCheck - проверка изменений');
  }

  ngAfterContentInit() {
    this.addCall('4. ngAfterContentInit - контент вставлен');
  }
  
  ngAfterContentChecked() {
    this.addCall('5. ngAfterContentChecked - контент проверен');
  }

  ngAfterViewInit() {
    this.addCall('6. ngAfterViewInit - страница отрисована');
  }

  ngAfterViewChecked() {
    this.addCall('7. ngAfterViewChecked - страница проверена');
  }

  addCall(methodName: string) {
    const time = new Date().toLocaleTimeString();
    this.calls.unshift(`${time} - ${methodName}`);

    if (this.calls.length > 10) {
      this.calls.pop();
    }
  }
  
  clearCalls() {
    this.calls = [];
  }

  changeRecipe() {
    if (this.breadType === 'Белый хлеб') {
      this.breadType = 'Ржаной хлеб';
    } else {
      this.breadType = 'Белый хлеб';
    }
  }
}