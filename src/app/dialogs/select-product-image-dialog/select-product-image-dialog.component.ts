import { Component, Inject, Output, OnInit } from '@angular/core';
import { BaseDialog } from '../base/base-dialogs';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FileUploadOptions } from '../../services/common/file-upload/file-upload.component';
import { ProductService } from '../../services/common/models/product.service';
import { List_Product_Image } from '../../contracts/list_product_image';

@Component({
  selector: 'app-select-product-image-dialog',
  templateUrl: './select-product-image-dialog.component.html',
  styleUrls: ['./select-product-image-dialog.component.scss'] 
})
export class SelectProductImageDialogComponent extends BaseDialog<SelectProductImageDialogComponent> implements OnInit {
  
  @Output() options!: Partial<FileUploadOptions>;

  constructor(
    dialogRef: MatDialogRef<SelectProductImageDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: SelectProductImageState | string,
    private productService : ProductService
  ) {
    super(dialogRef);
  }

  images : List_Product_Image[];
  



  async ngOnInit(): Promise<void> {
   // this.images = await this.productService.readImages(this.data as string);
    this.options = {
      accept: ".png , .jpg , .jpeg , .gif",
      action: "upload",
      controller: "products",
      explanation: "Ürün resmini seçin veya buraya sürükleyin...",
      isAdminPage: true,
      queryString: `id=${this.data || ''}`, // Boş olması durumunda varsayılan bir değer
    }
   }
}

export enum SelectProductImageState {
  Close
}
