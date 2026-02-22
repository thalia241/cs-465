import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';
import { AuthenticationService } from '../services/authentication';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trip-card.html',
  styleUrl: './trip-card.css'
})
export class TripCard implements OnInit {

  @Input('trip')
  
  trip!: Trip;

  @Output() deleted = new EventEmitter<string>();

  constructor(private router: Router, private tripData: TripData, private authenticationService: AuthenticationService) {}

  ngOnInit(): void {
  }

  public editTrip(trip: Trip): void {
    localStorage.removeItem('tripCode');
    localStorage.setItem('tripCode', trip.code);
    this.router.navigate(['edit-trip']);
  }

  public deleteTrip(tripCode: string): void {
    this.tripData.deleteTrip(tripCode).subscribe({
      next: () => {
        this.deleted.emit(tripCode);  
      },
      error: (error) => {
        console.log('Error deleting trip:', error);
    }
    });
  }

  public isLoggedIn() {
    return this.authenticationService.isLoggedIn(); 

  }

}
 
