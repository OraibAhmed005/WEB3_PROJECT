import { Category } from 'src/app/interfaces/category.interface';
import { Component, CUSTOM_ELEMENTS_SCHEMA, input, output, OnInit } from '@angular/core';
import { IonicSlides, IonCol } from '@ionic/angular/standalone';
import { ImageCircleComponent } from 'src/app/widgets/image-circle/image-circle.component';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.scss'],
  imports: [IonCol, ImageCircleComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CategoriesComponent  implements OnInit {

  swiperModules = [IonicSlides];
  categories = input<Category[]>([]);
  selectedId = input<number | null>(null);
  categorySelected = output<number>();

  onSelect(id: number) {
    this.categorySelected.emit(id);
  }

  constructor() { }

  ngOnInit() {}

}
