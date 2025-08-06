import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProductsRoutingModule } from './products-routing.module';
import { ProductsComponent } from './products.component';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { ProductModalComponent } from './product-modal/product-modal.component';
import { ReactiveFormsModule } from '@angular/forms';
import { ValidateFormService } from '../../shared/services/validate-form.service';
import { TooltipModule } from 'ngx-bootstrap/tooltip';

@NgModule({
  declarations: [ProductsComponent, ProductModalComponent],
  imports: [
    CommonModule,
    ProductsRoutingModule,
    ProductCardComponent,
    ReactiveFormsModule,
    TooltipModule.forRoot(),
  ],
})
export class ProductsModule {}
