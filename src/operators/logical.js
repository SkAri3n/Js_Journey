// src/operators/logical.js

function logicalOperators() {
    let a = 6;
    let b = 5;
    let condi1 = a > b;
    let condi2 = a === 6;

    console.log("condi1 && condi2:", condi1 && condi2);
    console.log("condi1 || condi2:", condi1 || condi2);
    console.log("!(a < b):", !(a < b));
}

logicalOperators();