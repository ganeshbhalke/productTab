import { Component, OnInit } from '@angular/core';
import { Iproduct } from '../../modules/product';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit {


selectedProduct :string ='iPhone 14';



productArr: Iproduct[] = [
  {
    id: 'p1',
    name: 'iPhone 14',
    price: 70000,
    rating: 4.8,
    image: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-14.jpg',
    description: 'Apple iPhone 14...'
  },
  {
    id: 'p2',
    name: 'Samsung Galaxy S23',
    price: 65000,
    rating: 4.7,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2ibvjGua83zDoC5FSBHgLB0Ffa-qOEyW3DA&s',
    description: 'Samsung flagship...'
  },
  {
    id: 'p3',
    name: 'OnePlus 11',
    price: 60000,
    rating: 4.6,
    image: 'https://fdn2.gsmarena.com/vv/bigpic/oneplus-11.jpg',
    description: 'Fast performance...'
  },
   {
    id: 'p4',
    name: 'iPhone 13',
    price: 65000,
    rating: 4.7,
    image: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-13.jpg',
    description: 'Powerful A15 chip with great camera.'
  },
  {
    id: 'p5',
    name: 'Samsung Galaxy A54',
    price: 38000,
    rating: 4.5,
    image: 'https://st.gsmarena.com/imgroot/reviews/23/samsung-galaxy-a54/lifestyle/-1200w5/gsmarena_002.jpg',
    description: 'Balanced performance with strong battery.'
  },
  {
    id: 'p6',
    name: 'Realme GT Neo 3',
    price: 30000,
    rating: 4.4,
    image: 'https://fdn2.gsmarena.com/vv/bigpic/realme-gt-neo3.jpg',
    description: 'Fast charging and smooth gaming performance.'
  }
];
  isInEditMode!: boolean;


  constructor() { }

  ngOnInit(): void {
  }

  onProductClick(p :string){
    this.selectedProduct=p;
      this.isInEditMode = true;

  }

}
