import { Component, signal } from '@angular/core';
import { UserApiService } from '../../services/user.service';
import { UserModel } from '../../models/user.model';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  userDetails = signal<UserModel>(new UserModel());
  constructor(private userApiService: UserApiService) {
    this.userApiService.getUserDetails().subscribe(
      {
        next: (response: any) => {
          const fetchedUserDetails = new UserModel(response.id,
            response.firstName,
            response.maidenName,
            response.lastName,
            response.age,
            response.gender,
            response.email,
            response.image
          )
          this.userDetails.set(fetchedUserDetails);
        },
        error: (err) => console.log(err)
      }
    );
  }
}
