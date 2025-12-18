/**
 * Random password generator
 */


function generatePassword(length, includeLowercase, includeUppercase, includeNumbers, includeSymbols){


    const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
    const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numberChars = "0123456789";
    const symbolChars = "!@#$%&*-_+=";

    let allowedChars = "";
    let password = "";

    allowedChars += includeLowercase ? lowercaseChars : "";
    allowedChars += includeUppercase ? uppercaseChars : "";
    allowedChars += includeNumbers ? numberChars : "";
    allowedChars += includeSymbols ? symbolChars : "";

    
    if(length <= 0){
        return `(PASSWORD LENGTH MUST BE AT LEAST 1)`
    }

    if(allowedChars.length === 0){
        return `(AT LEAST 1 SET OF CHARACTERS NEEDS TO BE SELECTED)`;
    }

    //Generating the password

    for(let i = 0; i < length; i++){
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[randomIndex];
    }

    return password;
}



const passwordLength = 10;
const includeLowercase = false;
const includeUppercase = false;
const includeNumbers = false;
const includeSymbols = false;

const password = generatePassword(passwordLength, includeLowercase,includeUppercase, includeNumbers, includeSymbols);

//const password = "test";

console.log(`Generated password: ${password}`);

