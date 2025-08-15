import { Injectable } from '@angular/core';
import { HttpClientService } from '../http-client.service';
import { Create_Product } from '../../../contracts/create_product';
import { HttpErrorResponse } from '@angular/common/http';
import { List_Product } from '../../../contracts/list_product';
import { firstValueFrom, lastValueFrom, Observable, of } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { List_Product_Image } from '../../../contracts/list_product_image';
import { promises } from 'dns';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  constructor(private httpClientService: HttpClientService) {}

  create(
    product: Create_Product,
    successCallback: () => void,
    errorCallback: (errorMessage: string) => void
  ): void {
    this.httpClientService.post({ controller: 'products' }, product)
      .pipe(
        tap(() => successCallback()),
        catchError((error: unknown) => {
          if (error instanceof HttpErrorResponse) {
            const errors: Array<{ key: string, value: Array<string> }> = error.error;
            let message = '';
            errors.forEach(err => {
              err.value.forEach(v => {
                message += `${v}<br>`;
              });
            });
            errorCallback(message);
          } else {
            errorCallback('An unknown error occurred.');
          }
          return of(null); // Hata durumunda observable zincirine devam ediyoruz.
        })
      )
      .subscribe(); // Tap ile gelen akışı başlatmak için bir boş subscribe bırakıyoruz.
  }

  async read(
    page : number = 0 ,
    size :  number = 5,
    successCallback: () => void,
    errorCallback: (errorMessage: string) => void
  ): Promise<{totalCount : number; products : List_Product[]}> {
    try {
      const data = await lastValueFrom(
        this.httpClientService.get<{totalCount : number; products : List_Product[]}>({ controller: 'products' , queryString: `page=${page}&size=${size}`})

      );
      successCallback();
      return data;
    } catch (error: unknown) {
      if (error instanceof HttpErrorResponse) {
        errorCallback(error.message);
      } else {
        errorCallback('An unknown error occurred.');
      }
      return { totalCount: 0, products: [] };
    }


  }

  async delete(id : string){
   const deleteObservable : Observable<any> = this.httpClientService.delete<any>({
      controller : "products"
    }, id);
   var a = await firstValueFrom(deleteObservable);
   
  }

  async readImages(id :string): Promise<List_Product_Image[]>{
    const getObservable : Observable<List_Product_Image[]> = this.httpClientService.get<List_Product_Image[]>({
      action:"getproductimage",
      controller: "products",
    },id);

   return await firstValueFrom(getObservable);
  }


}
