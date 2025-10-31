let myName: string = "Hakob";
let myAge: number = 25;
let isStudent: boolean = true;

let numbers: number[] = [1, 2, 3, 4];
let fruits: string[] = ["apple", "banana", "orange"];
const password:(string | number)[] = ['hakob',1234];
let person: [string, number] = ["Anna", 30];

enum Role {
  Admin = "ADMIN",
  User = "USER",
  Guest = "GUEST"
}

let myRole: Role = Role.Admin;

let randomValue: any = 42;
randomValue = "hello";
randomValue = true;

let value: unknown = "Text";
if (typeof value === "string") {
  console.log(value.toUpperCase());
}

function logMessage(message: string): void {
  console.log("Message:", message);
}

function throwError(msg: string): never {
  throw new Error(msg);
}
