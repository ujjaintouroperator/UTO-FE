import { Component, EventEmitter, Output, Input, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../services/auth.service';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-register',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent implements OnInit{

  public registerForm!: FormGroup;

  constructor(
    private authService: AuthService
  ) {}

  ngOnInit()  {
    this.createRegistrationForm();
  }

  /**
   * create registration form
   */
  createRegistrationForm(){
    this.registerForm = new FormGroup({
      name: new FormControl(''),
      email: new FormControl(''),
      password: new FormControl(''),
      confirm_password: new FormControl('')
    });
  }

  /**
   * submit registration form
   */
  submitRegistration(){
    console.log("form submitted----------------------",this.registerForm);
    this.registerForm.markAllAsTouched();
    if(this.registerForm.valid){
      this.authService.registerUser(this.registerForm.value).subscribe((res: any)=>{
  
      });
    }
  }

}
