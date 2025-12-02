// This is the main entry point for the application.
// Importing modules from different files to run the overall program.

import { student } from './objects/students.js';
import { product } from './objects/products.js';
import { profile } from './objects/profiles.js';
import { add, subtract } from './operators/arithmetic.js';
import { assignAdd } from './operators/assignment.js';
import { compare } from './operators/comparison.js';
import { logicalAnd } from './operators/logical.js';
import { checkVotingEligibility } from './conditionals/if-else.js';
import { checkAdult } from './conditionals/ternary-switch.js';
import { calculateSum } from './loops/for-loop.js';
import { countToFive } from './loops/while-loop.js';
import { iterateString } from './loops/for-of-loop.js';
import { manipulateString } from './strings/strings.js';
import { manipulateArray } from './arrays/arrays.js';
import { countVowels } from './functions/functions.js';
import { manipulateDOM } from './dom/dom-manipulation.js';

// Example usage of imported modules
console.log(student);
console.log(product);
console.log(profile);

console.log("Addition:", add(5, 3));
console.log("Subtraction:", subtract(5, 3));

assignAdd(6);
console.log("Comparison:", compare(5, 2));

console.log("Logical AND:", logicalAnd(true, false));

checkVotingEligibility(20);
console.log("Ternary Check:", checkAdult(17));

console.log("Sum from 1 to 5:", calculateSum());
countToFive();
iterateString("Hello");

manipulateString("  Hello World  ");
manipulateArray([1, 2, 3, 4, 5]);

console.log("Vowel Count:", countVowels("Hello World"));

manipulateDOM();