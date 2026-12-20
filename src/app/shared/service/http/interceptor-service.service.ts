import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { SessionService } from '../session/session.service';
import { CookiesKey } from '../../enum/http-header-key.enum';
import { CookiesService } from '../cookies/cookies.service';

@Injectable()
export class HttpService {
  constructor(
    private http: HttpClient,
    private cookies: CookiesService,
    private sessionSrv: SessionService
  ) { }

  get(url: string, options?: { headers?: HttpHeaders }): Observable<any> {
    return this.send(this.http.get(url, this.requestOptions(options)));
  }

  post(url: string, data: any, options?: { headers?: HttpHeaders }): Observable<any> {
    return this.send(this.http.post(url, data, this.requestOptions(options)));
  }

  put(url: string, data: any, options?: { headers?: HttpHeaders }): Observable<any> {
    return this.send(this.http.put(url, data, this.requestOptions(options)));
  }

  delete(url: string, options?: { headers?: HttpHeaders }): Observable<any> {
    return this.send(this.http.delete(url, this.requestOptions(options)));
  }

  private requestOptions(options?: { headers?: HttpHeaders }): { headers: HttpHeaders } {
    let headers = options && options.headers ? options.headers : new HttpHeaders();
    if (!options || options.headers == null) {
      headers = headers.set('Authorization', this.cookies.getCookies(CookiesKey.TOKEN.toString()));
    }
    return { headers };
  }

  private send(request: Observable<any>): Observable<any> {
    this.beforeRequest();
    return request.pipe(catchError(error => {
      this.onError(error);
      return throwError(error);
    }));
  }

  private beforeRequest(): void {
    if (this.cookies.getCookies(CookiesKey.TOKEN.toString()) === '') {
      this.sessionSrv.emitChange('expire');
    }
  }

  private onError(error: any): void {
    if (error.status === 401) {
      this.cookies.deleteCookie(CookiesKey.TOKEN.toString());
      this.sessionSrv.emitChange('expire');
      window.location.href = '/#/login';
    }
  }
}