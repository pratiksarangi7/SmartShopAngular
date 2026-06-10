import { BehaviorSubject } from "rxjs";

export const firstNameSubject = new BehaviorSubject<string | undefined>(undefined);

export const logout = () => {
    localStorage.removeItem("token");
    firstNameSubject.next(undefined);
}

export const isLoggedIn = () => {
    const token = localStorage.getItem("token");
    return token ? true : false;
}

export const changeFirstName = () => {
    const firstName = localStorage.getItem("firstName");
    if (firstName) {
        console.log("writing first name to frontend!");
        firstNameSubject.next(firstName);
    }
}

