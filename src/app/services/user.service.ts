import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { baseUrl } from "../../environment";
import { Observable } from "rxjs";

@Injectable({
    providedIn: "root"
})
export class UserApiService {
    constructor(private http: HttpClient) {
    }
    getUserDetails(): Observable<any> {
        const token = localStorage.getItem('token');
        return this.http.get(baseUrl + '/user/me', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })
    }
}