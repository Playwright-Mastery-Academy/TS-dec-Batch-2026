


interface Tool {
    readonly name: string, 
    age: number, 
    company: string, 
    country: string, 
    state?: string
}



const automationTool: Tool = {
    name: "playwright",
    age: 7,
    company: "microsoft",
    country: "USA",
}

const objTwo: Tool = {
    name: "cypress",
    age: 10,
    company: "Cypress.io",
    country: "UK",
    state: "London"
}

// objTwo.name = ""