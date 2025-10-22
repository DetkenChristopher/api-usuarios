import { CanActivateFn, Router } from '@angular/router';

import { Inject, inject } from '@angular/core';
import { Auth } from '../services/auth';

export const authGuard: CanActivateFn = (route, state) => {

  const authService= inject(Auth);
  const router= inject(Router);

  




  if(!authService.sesionIniciada()){
router.navigate(['/login']);
return false;
}


return true;
};
