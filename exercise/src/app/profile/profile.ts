import { Component } from '@angular/core';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  name : string = "Khansh";
  age : number = 5;
  avatar : string = "https://images.pexels.com/photos/40726788/pexels-photo-40726788.jpeg?cs=srgb&dl=pexels-konrads-photo-40726788.jpg&fm=jpg&_gl=1*blnbt9*_ga*MTIzNzQ5MTQ3NC4xNzk4MTg0NjAw*_ga_8JE65Q40S6*czE3OTgxODQ1OTkkbzEkZzAkdDE3OTgxODQ2MDAkajU5JGwwJGgw";
}
