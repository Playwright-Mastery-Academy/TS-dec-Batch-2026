


type ArrTwo = [string, string, string, number, boolean, null, string, number, number, number, boolean, string]

const arrTwo: ArrTwo = ["playwright", "cypress", "selenium", 23, true, null, "testcafe", 33, 44, 55, false, "str"]



type Obj = {
    readonly name: string, 
    age: number, 
    company: string, 
    country: string, 
    state?: string
}

const objThree: Obj = {
    name: "cypress",
    age: 10,
    company: "Cypress.io",
    country: "UK",
    state: "London"
}


// union type


type Status = "active" | "inactive" | "pending" | "delete"


const userStatus: Status = "delete"





// intersection type

type UserNameType = {
    fName: string,
    lName: string
}

type UserInfoType = {
    address: string,
    city: string
}

type UserCompleteInfoType = UserNameType & UserInfoType


const userName: UserNameType = {
    fName: "Aravind",
    lName: "purusothaman"
}

const userInfo: UserInfoType = {
    address: "AKS Nagar",
    city: "Cbe"
}

const UserCompleteInfo: UserCompleteInfoType = {
    fName: "Aravind",
    lName: "purusothaman",
    address: "AKS Nagar",
    city: "Cbe"
}