import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutComponent } from './admin/layout/layout.component';
import { DashboardComponent } from './admin/components/dashboard/dashboard.component';


import { HomeComponent } from './ui/components/home/home.component';
import { ProductComponent } from './ui/components/product/product.component';
import { BasketsComponent } from './ui/components/baskets/baskets.component';
import { ProductsComponent } from './admin/components/products/products.component';


const routes: Routes = [
  {
   

    path: "admin", component: LayoutComponent, children:[
      
      {path : "", component: DashboardComponent },
      { path: 'products', component: ProductsComponent },
      { path: "customers", loadChildren: () => import("./admin/components/customers/customers.module").then(module => module.CustomersModule)},
      {path: "orders", loadChildren: () => import("./admin/components/orders/orders.module").then(module => module.OrdersModule)},
      {path:"products", loadChildren: () =>import("./admin/components/products/products.module").then(module =>module.ProductsModule)}

    ]
  },
 
  {path : "" , component : HomeComponent },
  { path: 'product', component: ProductComponent },
  { path: 'basket', component: BasketsComponent },
  { path: "baskets", loadChildren: () => import("./ui/components/baskets/baskets.module").then(module => module.BasketsModule)},
  { path: "product", loadChildren: () => import("./ui/components/product/product.module").then(module => module.ProductModule)},
 
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
