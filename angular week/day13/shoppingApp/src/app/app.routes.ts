import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Products } from './components/products/products';

import { UpdateProduct } from './components/update-product/update-product';
import { DeleteProduct } from './components/delete-product/delete-product';
import { AddProduct } from './components/add-product/add-products';


export const routes: Routes = [
  { path: '', component:Home },
  { path: 'about', component:About },
  { path: 'products', component:Products },
  { path: 'add', component:AddProduct },
  { path: 'update/:id', component:UpdateProduct },
  { path: 'delete/:id', component:DeleteProduct }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}