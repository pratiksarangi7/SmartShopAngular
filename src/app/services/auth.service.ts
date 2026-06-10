import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { baseUrl } from "../../environment";
import { LoginModel } from "../models/login.model";
import { Observable } from "rxjs";
import { tap } from "rxjs/operators";

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    constructor(private http: HttpClient) {
    }
    public loginApiCall(loginModel: LoginModel): Observable<any> {
        const url = baseUrl + '/user/login';
        return this.http.post(url, loginModel).pipe(
            tap((response: any) => {
                localStorage.setItem('token', response.accessToken);
                localStorage.setItem('username', response.username);
                localStorage.setItem('firstName', response.firstName);
            })
        );
    }
}