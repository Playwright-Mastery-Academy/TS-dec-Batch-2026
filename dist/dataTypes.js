"use strict";
let automation = "playwright";
automation = "cypress";
let num = 30;
num = 22;
let bool = true;
bool = false;
let nullValue = null;
nullValue = 23;
let undefinedValue = undefined;
undefinedValue = "";
// it disbales type checking
let anyValue = "string";
anyValue = 23;
anyValue = [];
anyValue = {};
// console.log(anyValue.toUpperCase());
// unknown is safer than any
let unknownValue = "Playwright";
unknownValue = "str";
if (typeof unknownValue === "string") {
    console.log(unknownValue.toUpperCase());
}
//# sourceMappingURL=dataTypes.js.map