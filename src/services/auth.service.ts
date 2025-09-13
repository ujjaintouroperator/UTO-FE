import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Register, Login } from '../interfaces/userAuth';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:3000/api'; // replace with backend
  private authState = new BehaviorSubject<boolean>(this.hasToken());

  constructor(private http: HttpClient) {}

  /**
   * for register user
   */
  registerUser(data: Register): Observable<any> {
    return this.http.post(`${this.apiUrl}/user/register`, data);
  }

  /**
   * for login user
   */
  login(credentials: Login): Observable<any> {
    return this.http.post(`${this.apiUrl}/user/login`, credentials).pipe(
      // tap((res: any) => {
      //   if (res.token) {
      //     localStorage.setItem('token', res.token);
      //     this.authState.next(true);
      //   }
      // })
    );
  }





  private hasToken(): boolean {
    return !!localStorage.getItem('token');
  }

  isLoggedIn(): Observable<boolean> {
    return this.authState.asObservable();
  }




  logout() {
    localStorage.removeItem('token');
    this.authState.next(false);
  }
}
