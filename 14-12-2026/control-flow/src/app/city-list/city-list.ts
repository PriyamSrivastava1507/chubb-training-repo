import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-city-list',
  styleUrl: './city-list.css',
  templateUrl: './city-list.html',
})
export class CityList {
  cities = signal<{ name:string, display:boolean }[]>([
    { name: 'Hyderabad', display: true },
    { name: 'Mumbai', display: true },
    { name: 'Delhi', display: true },
    { name: 'Pune', display: true },
    { name: 'Chennai', display: true }
  ]);

  clearAll = () => {
    this.cities.set([]);
  }

  delete = (name: string) => {
    this.cities.update(cities => cities.filter(city => city.name !== name));
  }

  toggleDisplay = (name: string) => {
    this.cities.update(cities => 
      cities.map((city) => city.name === name ? { ...city, display: !city.display } : city)
    )
  }
}
