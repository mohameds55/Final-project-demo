import { Component } from '@angular/core';
import { ProductService } from '../../shared/services/product.service';
import { Subject, take, takeUntil } from 'rxjs';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ProductModalComponent } from './product-modal/product-modal.component';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss',
})
export class ProductsComponent {
  constructor(
    private productService: ProductService,
    private modalService: BsModalService
  ) {}
  products: any[] = [];
  destroy$ = new Subject<void>();
  modalRef?: BsModalRef | null;
  ngOnInit() {
    this.getProducts();
  }
  openProductModal(product?: any) {
    console.log('Opening product modal', product);
    this.modalRef = this.modalService.show(ProductModalComponent, {
      class: 'modal-lg',
      initialState: {
        product: product, // Pass the product data if available
      },
    });
  }
  getProducts() {
    this.productService
      .getProducts()
      .pipe(takeUntil(this.destroy$))
      .subscribe((data: any) => {
        this.products = data;
      });
  }
  deleteProduct(id: string) {
    this.productService.deleteProduct(id).subscribe({
      next: (response) => {
        console.log('Product deleted successfully', response);
        this.getProducts(); // Refresh the product list
      },
      error: (error) => {
        console.error('Error deleting product', error);
      },
    });
  }
}
