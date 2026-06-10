import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { baseUrl } from "../../environment";
import { Observable } from "rxjs";

@Injectable({
    providedIn: "root"
})
export class ProductApiService {
    constructor(private http: HttpClient) {
    }
    public getAllProductsApiCall(): Observable<any>  {
        let url = baseUrl + "/products";
        return this.http.get(url);
    }
    public getSingleProductApiCall(productId: string): Observable<any>  {
        let url = baseUrl + `/products/${productId}`;
        return this.http.get(url);
    }
}