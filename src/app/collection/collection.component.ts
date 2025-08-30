import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-collection',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './collection.component.html',
  styleUrl: './collection.component.css'
})
export class CollectionComponent {
  products = [
    {
      id: '#101',
      name: 'Earrings',
      description: 'Terracotta Earrings with Pearl Detailing',
      image: '/assets/IMG_1032.jpeg'
    },
    {
      id: '#102',
      name: 'Earrings',
      description: 'Green Stone Statement Earrings',
      image: '/assets/IMG_1033.jpeg'
    },
    {
      id: '#103',
      name: 'Jewellery Set',
      description: 'Fabric Necklace & Earring Set',
      image: 'assets/IMG_1034.jpeg'
    },
    {
      id: '#104',
      name: 'Earrings',
      description: 'Red Stone Fabric Earrings',
      image: 'assets/IMG_1035.jpeg'
    },
    {
      id: '#105',
      name: 'Earrings',
      description: 'Teardrop Green Stone Earrings',
      image: 'assets/IMG_1036.jpeg'
    },
    {
      id: '#106',
      name: 'Earrings',
      description: 'Blue Fabric Stud Earrings',
      image: 'assets/IMG_1037.jpeg'
    }
  ];
}
