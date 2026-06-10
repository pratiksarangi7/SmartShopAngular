import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Dashboard } from './components/dashboard/dashboard';
import { Products } from './components/products/products';
import { ProductDetails } from './components/product-details/product-details';
import { Profile } from './components/profile/profile';
import { authGuard } from './guards/authguard';
export const routes: Routes = [
  { path: "", component: Login },
  {
    path: "dashboard",
    component: Dashboard,
    canActivate: [authGuard],
    children: [
      { path: "", redirectTo: "products", pathMatch: "full" },
      { path: "products", component: Products },
      { path: "product-details/:id", component: ProductDetails },
      { path: "profile", component: Profile }
    ]
  }
];

