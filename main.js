/**
 * Random password generator
 */

const form = document.getElementById("passwordForm");
const passwordLength = document.getElementById("pl");
const includeLowercase = document.getElementById("lowercase");
const includeUppercase = document.getElementById("uppercase");
const includeNumbers = document.getElementById("numbers");
const includeSymbols = document.getElementById("symbols");


const output = document.getElementById("passwordOutput");
const copyBtn = document.getElementById("copyBtn");


function pickRandomChar(chars) {
    const index = Math.floor(Math.random() * chars.length);
    return chars[index];
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = array[i];
        array[i] = array[j];
        array[j] = tmp;
    }
}

function generatePassword(){


    const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
    const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numberChars = "0123456789";
    const symbolChars = "!@#$%&*-_+=";
    
    
    const length = Number(passwordLength.value);
    const allowLowercase = includeLowercase.checked;
    const allowUppercase = includeUppercase.checked;
    const allowNumbers = includeNumbers.checked;
    const allowSymbols = includeSymbols.checked;

    const selectedSets = [];
    if (allowLowercase) selectedSets.push(lowercaseChars);  
    if (allowUppercase) selectedSets.push(uppercaseChars);
    if (allowNumbers) selectedSets.push(numberChars);
    if (allowSymbols) selectedSets.push(symbolChars);


    //Validations
    if (selectedSets.length === 0) return "(SELECT AT LEAST 1 SET)";

    if (!Number.isInteger(length) || length < 1) {
    return "(INVALID PASSWORD LENGTH)";
    }

    //We garantee at least 1 char of each set selected
    const passwordChars = [];

    for (let i = 0; i < selectedSets.length; i++) {
        passwordChars.push(pickRandomChar(selectedSets[i]));
    }

    //Make the pool of the another chars
    let allowedChars = "";
    for (let i = 0; i < selectedSets.length; i++) {
        allowedChars += selectedSets[i];
    }

    //We append random chars to the initial set
    while (passwordChars.length < length) {
        passwordChars.push(pickRandomChar(allowedChars));
    }

    //We shuffle with Fisher–Yates shuffle
    shuffle(passwordChars);

    return passwordChars.join("");
}



form.addEventListener("submit", function (event) {
    event.preventDefault();
    const password = generatePassword();

    output.textContent = password;

    if (password.startsWith("(")) {
    copyBtn.disabled = true;
    } else {
        copyBtn.disabled = false;
    }
});


copyBtn.addEventListener("click", function () {
    if (copyBtn.disabled) return;
    const text = output.textContent;
    navigator.clipboard.writeText(text);
});

