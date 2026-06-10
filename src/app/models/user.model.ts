export class UserModel {
    constructor(
        public id: number = 0,
        public firstName: string = "",
        public lastName: string = "",
        public maidenName: string = "",
        public age: number = 0,
        public gender: string = "",
        public email: string = "",
        public image: string = ""
    ) {}
}