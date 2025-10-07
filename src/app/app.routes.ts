import { Routes } from '@angular/router';
import { Component1} from './component1/component1';
import { Component2 } from './component2/component2';
import { Component3 } from './component3/component3';
import { Component4 } from './component4/component4';

export const routes: Routes = [
  { path: 'uno', component: Component1 },
  { path: 'dos', component: Component2},
  { path: 'tres', component: Component3 },
  { path: 'cuatro', component: Component4 },
 
];