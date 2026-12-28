

let automation: string = "playwright"

automation = "cypress"


let num: number = 30

num = 22


let bool: boolean = true

bool = false


let nullValue: null | string | number = null

nullValue = 23


let undefinedValue: undefined | string = undefined

undefinedValue = ""


// it disbales type checking

let anyValue: any = "string"

anyValue = 23

anyValue = []

anyValue = {}

// console.log(anyValue.toUpperCase());

// unknown is safer than any

let unknownValue: unknown = null

unknownValue = "string"

if(typeof unknownValue === "string") {
    console.log(unknownValue.toUpperCase());
}



const arr: (string | number | boolean | null)[] = ["playwright", "cypress", "selenium", 23, true, null, "testcafe", 33, 44, 55, false]



const obj: {name: string, age: number, company: string, country: string, state: string} = {
    name: "playwright",
    age: 7,
    company: "microsoft",
    country: "USA",
    state: "florida"
}


function printValue(): number {
    console.log("playwright");
    return 23
}




function add(a: number, b: number): number {
    return a + b
}