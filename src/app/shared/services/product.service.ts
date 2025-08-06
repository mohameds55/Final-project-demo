import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(private http: HttpClient) {}
  getProducts() {
    const BaseUrl = environment.apiUrl + 'products';
    return this.http.get(BaseUrl);
  }
  getProductById(id: string) {
    const BaseUrl = environment.apiUrl + 'products/' + id;
    return this.http.get(BaseUrl);
  }
  addProduct(product: any) {
    const BaseUrl = environment.apiUrl + 'products';
    return this.http.post(BaseUrl, product);
  }
  updateProduct(id: string, product: any) {
    const BaseUrl = environment.apiUrl + 'products/' + id;
    return this.http.put(BaseUrl, product);
  }
  deleteProduct(id: string) {
    const BaseUrl = environment.apiUrl + 'products/' + id;
    return this.http.delete(BaseUrl);
  }
}
