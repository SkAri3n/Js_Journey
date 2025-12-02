// This file contains functions that manipulate the DOM, such as selecting elements, modifying attributes, and creating new elements.

function updateHeadingText(newText) {
    let h2 = document.querySelector("h2");
    if (h2) {
        h2.innerText = newText;
    }
}

function createButton(buttonText) {
    let newBtn = document.createElement("button");
    newBtn.innerText = buttonText;
    return newBtn;
}

function appendButtonToDiv(button) {
    let div = document.querySelector("div");
    if (div) {
        div.after(button);
    }
}

function removeParagraph() {
    let para = document.querySelector("p");
    if (para) {
        para.remove();
    }
}

function setAttributeToElement(selector, attribute, value) {
    let element = document.querySelector(selector);
    if (element) {
        element.setAttribute(attribute, value);
    }
}