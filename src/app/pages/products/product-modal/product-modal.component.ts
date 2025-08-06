import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ValidateFormService } from '../../../shared/services/validate-form.service';
import { ProductService } from '../../../shared/services/product.service';

@Component({
  selector: 'app-product-modal',
  templateUrl: './product-modal.component.html',
  styleUrl: './product-modal.component.scss',
})
export class ProductModalComponent {
  productForm!: FormGroup;
  product: any;
  constructor(
    private fb: FormBuilder,
    private validateFormService: ValidateFormService,
    private productService: ProductService
  ) {}
  ngOnInit() {
    this.productForm = this.fb.group({
      title: [''],
      price: [''],
      description: [''],
      category: [''],
      image: [''],
    });
    if (this.product) {
      this.productForm.patchValue(this.product);
    }
    console.log('Product data:', this.product);
  }
  onsubmit() {
    if (this.product && this.product.id) {
      this.editProduct();
    } else {
      this.createProduct();
    }
  }
  createProduct() {
    if (this.productForm.invalid) {
      return this.validateFormService.validateAllFormFields(this.productForm);
    }
    // Logic to save the product
    this.productService.addProduct(this.productForm.value).subscribe({
      next: (response) => {
        console.log('Product added successfully', response);
        // Reset form or close modal
        this.productForm.reset();
      },
      error: (error) => {
        console.error('Error adding product', error);
      },
    });
  }
  editProduct() {
    if (this.productForm.invalid) {
      return this.validateFormService.validateAllFormFields(this.productForm);
    }
    // Logic to update the product
    this.productService
      .updateProduct(this.product.id, this.productForm.value)
      .subscribe({
        next: (response) => {
          console.log('Product updated successfully', response);
          // Reset form or close modal
          this.productForm.reset();
        },
        error: (error) => {
          console.error('Error updating product', error);
        },
      });
  }
}
