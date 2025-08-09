import { JsonPipe } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserDetails } from './user-details';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, JsonPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {


  constructor(private userDetailService: UserDetails){}

  ngOnInit(): void {
    this.user = this.userDetailService.getUserDetails().subscribe({
      next:(data)=>{
        this.user = data;
      },
      error:(error)=>{
        alert(error.message);
      }
    })
  }

  protected readonly title = signal('my-app');

  user:any;

  //  ngOnInit(): void {
  //      this.user = this.userDetailsService.getUserDetails();
  // }

}
