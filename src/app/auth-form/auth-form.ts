import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormControl, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { NgForm } from '@angular/forms';  

@Component({
  selector: 'app-auth-form',
  templateUrl: './auth-form.html',
  styleUrls: ['./auth-form.scss'],
  standalone: false
})
export class AuthFormComponent implements OnInit {

  loginData = {
    email: '',
    password: ''
  };
  
  loginSubmitted: boolean = false;
  
  @ViewChild('loginFormTemplate') loginFormTemplate!: NgForm;
  
  registerForm: FormGroup = new FormGroup({
    fullName: new FormControl('', [
      Validators.required,
      Validators.minLength(5),
      Validators.maxLength(50),
      Validators.pattern(/^[а-яА-ЯёЁa-zA-Z\s]+$/)
    ]),
    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),
    phone: new FormControl('', [
      Validators.required,
      Validators.pattern(/^(\+7|8)?\d{10}$/)
    ]),
    birthDate: new FormControl('', [
      Validators.required,
      this.dateValidator
    ]),
    age: new FormControl('', [
      Validators.required,
      Validators.min(16),
      Validators.max(100)
    ])
  });
  
  registerSubmitted: boolean = false;
  
  constructor() { }
  
  ngOnInit(): void { }

  dateValidator(control: AbstractControl): ValidationErrors | null {
    const dateStr = control.value;
    if (!dateStr) return null;
    
    const date = new Date(dateStr);
    const today = new Date();
    
    if (isNaN(date.getTime())) {
      return { invalidDate: true };
    }
    
    if (date > today) {
      return { futureDate: true };
    }
    
    return null;
  }
  
  onSubmitLogin(form: NgForm): void {
    this.loginSubmitted = true;
    
    if (form.valid) {
      console.log('Форма авторизации отправлена:', this.loginData);
      alert(`Вход выполнен!\nEmail: ${this.loginData.email}\nПароль: ${this.loginData.password}`);
      

      this.loginData = { email: '', password: '' };
      form.resetForm();
      this.loginSubmitted = false;
    } else {
      alert('Пожалуйста, заполните форму правильно');
    }
  }
  

  get registerFormControls() {
    return this.registerForm.controls;
  }
  
  onSubmitRegister(): void {
    this.registerSubmitted = true;
    
    if (this.registerForm.valid) {
      console.log('Форма регистрации отправлена:', this.registerForm.value);
      
      const formData = this.registerForm.value;
      alert(`Регистрация успешна!\n\nФИО: ${formData.fullName}\nEmail: ${formData.email}\nТелефон: ${formData.phone}\nДата рождения: ${formData.birthDate}\nВозраст: ${formData.age}`);
      
      this.registerForm.reset();
      this.registerSubmitted = false;
    } else {
      alert('Пожалуйста, заполните все поля правильно');
    }
  }
  
  resetAllForms(): void {
    if (this.loginFormTemplate) {
      this.loginFormTemplate.resetForm();
    }
    this.loginData = { email: '', password: '' };
    this.loginSubmitted = false;

    this.registerForm.reset();
    this.registerSubmitted = false;
  }
}