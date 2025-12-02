// src/strings/strings.js

function trimString(str) {
    return str.trim();
}

function sliceString(str, start, end) {
    return str.slice(start, end);
}

function replaceCharacter(str, search, replacement) {
    return str.replace(search, replacement);
}

function getCharacterAtIndex(str, index) {
    return str[index];
}

function concatenateStrings(str1, str2) {
    return str1 + str2;
}

// Exporting the functions for use in other modules
export { trimString, sliceString, replaceCharacter, getCharacterAtIndex, concatenateStrings };