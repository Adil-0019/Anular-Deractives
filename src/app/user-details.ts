import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserDetails {

  constructor(private HttpClient: HttpClient) {}

  getUserDetails(): Observable<any>{
    return this.HttpClient.get<any>(
      'https://6896c4ef250b078c20401d28.mockapi.io/test/test'
    )
  }
  // user = {
  //   id: 101,
  //   surname: "Shaikh",
  //   name: "Adil"
  // }

  // getUserDetails(){
  //   return this.user
  // }
  
}
