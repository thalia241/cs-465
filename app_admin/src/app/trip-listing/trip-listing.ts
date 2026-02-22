import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TripCard } from '../trip-card/trip-card'; 

import { TripData } from '../services/trip-data'; 
import { Trip } from '../models/trip'; 

import { Router } from '@angular/router'; 
import { AuthenticationService } from '../services/authentication'; 


@Component({ 
  selector: 'app-trip-listing', 
  standalone: true, 
  imports: [CommonModule, TripCard], 
  templateUrl: './trip-listing.html', 
  styleUrl: './trip-listing.css', 
  providers: [TripData] 
})

export class TripListing implements OnInit {

  trips!: Trip[] 
  message: string = '';

  constructor(
    private tripData: TripData,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private authenticationService: AuthenticationService
  ) {
    console.log('trip-listing constructor');
  }

  private getStuff(): void {
    this.tripData.getTrips()
      .subscribe({
        next: (value: any) => {
          this.trips = value;
          this.cdr.detectChanges(); 

          if (value.length > 0) {
            this.message = 'There are ' + value.length + ' trips available.';
          } else {
            this.message = 'There were no trips retireved from the database';
          }

          console.log(this.message);
        },
        error: (error: any) => {
          console.log('Error: ' + error);
        }
      });
  }

  ngOnInit(): void {
    console.log('ngOnInit');
    this.getStuff();
  }

  public addTrip(): void {
    this.router.navigate(['add-trip']);
  }

  public onTripDeleted(_: string): void {
    this.getStuff();
  }

  public isLoggedIn() { 
    return this.authenticationService.isLoggedIn(); 
  } 
}  
