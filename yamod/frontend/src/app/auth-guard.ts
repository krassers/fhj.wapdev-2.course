import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserService } from './user-service';

export const authGuard: CanActivateFn = () => {
  const userService = inject(UserService);
  return userService.isLoggedIn() || inject(Router).parseUrl('/login');
};
