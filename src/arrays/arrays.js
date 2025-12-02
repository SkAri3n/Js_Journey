// src/arrays/arrays.js

function addItemToArray(array, item) {
    array.push(item);
    return array;
}

function removeLastItemFromArray(array) {
    array.pop();
    return array;
}

function concatenateArrays(array1, array2) {
    return array1.concat(array2);
}

function shiftArray(array) {
    const removedItem = array.shift();
    return { array, removedItem };
}

function sliceArray(array, start, end) {
    return array.slice(start, end);
}

function spliceArray(array, start, deleteCount, ...items) {
    array.splice(start, deleteCount, ...items);
    return array;
}

function calculateAverage(marks) {
    const sum = marks.reduce((acc, val) => acc + val, 0);
    return sum / marks.length;
}

export {
    addItemToArray,
    removeLastItemFromArray,
    concatenateArrays,
    shiftArray,
    sliceArray,
    spliceArray,
    calculateAverage
};