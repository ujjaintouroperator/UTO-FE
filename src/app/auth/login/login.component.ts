import { Component, EventEmitter, Output, Input, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../services/auth.service';
import { CommonModule } from '@angular/common';
import { Login } from '../../../interfaces/userAuth';


@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent implements OnInit{

  public loginForm!: FormGroup;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.createLoginForm();
  }

  /**
   * create login form
   */
  createLoginForm(){
    this.loginForm = new FormGroup({
      email: new FormControl(''),
      password: new FormControl('')
    });
  }

  /**
   * login submit 
   */
  loginSubmit(){
    this.loginForm.markAllAsTouched();
    if(this.loginForm.valid){
      this.authService.login(this.loginForm.value).subscribe((res: any)=>{
        console.log("res---------",res);
      });
    }
  }

}

