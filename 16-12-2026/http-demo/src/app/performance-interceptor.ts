import { HttpInterceptorFn } from '@angular/common/http';
import { tap } from 'rxjs/internal/operators/tap';

export const performanceInterceptor: HttpInterceptorFn = (req, next) => {
  console.log('Entering Performance Interceptor');
  
  const startTime = Date.now();
  const method = req.method;
  const url = req.url;

  return next(req).pipe(
    tap(
      () => {
        const endTime = Date.now();
        const duration = endTime - startTime;
        console.log(`${method} ${url} completed in ${duration} ms`);
      }
    )
  )

};
