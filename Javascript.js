
// Print grade based on marks.  -->

let mark = 62;
if (mark >= 90 && mark <= 99) {
    console.log('My mark is ' + mark + '  - You got a \'A\' grade ');
}
else if (mark >= 75 && mark <= 89) {
    console.log('My mark is ' + mark + '  - You got a \'B\' grade  ');
}
else if (mark >= 65 && mark <= 74) {
    console.log('My mark is ' + mark + '  - You got a \'C\' grade  ');
}
else if (mark >= 35 && mark <= 64) {
    console.log('My mark is ' + mark + '  - You got a \'D\' grade  ');
}
else {
    console.log('My mark is ' + mark + '  - You Failed The Exam ')
}

console.log(" ------------------------------------------------ /n")


// Check if the year is a leap year or not leap year -->

let year = 2017;

if (year % 4 == 0) {
    console.log(year + ' is - A Leap Year')
}
else {
    console.log(year + ' is - Not A Leap Year')
}

console.log("------------------------------------------------/n")

 
// Simple calculator using switch  -->

let cal = '-';
let a = 10;
let b = 20;
switch (cal) {
    case "+":
        cal = a + b;
        break;
    case "-":
        cal = a - b;
        break;
    case "*":
        cal = a * b;
        break;
    case "/":
        break;
    default:
        cal = 'invalid';
        break;
}
console.log(cal)


console.log("------------------------------------------------/n")



// Check if the character is a vowel or consonant -->

let Character = 'T';
switch (Character) {
    case 'A':
    case 'E':
    case 'I':
    case 'O':
    case 'U':
    case 'a':
    case 'e':
    case 'i':
    case 'o':
    case 'u':
        console.log(Character + ' - is a vovel')
        break;
    default:
        console.log(Character + ' - is a Consonant');
        break;

}

console.log("------------------------------------------------/n")



// Find the sum of the first 10 numbers -->

let sum = 0;
let number = 10;
for (let i = 0; i <= number; i++) {
    sum += i;
}
console.log("Sum of first 10 numbers is:", sum);

console.log("------------------------------------------------/n")



// Function to check prime number or not -->

let count;

function check(num) {
    count = 0;
    for (let i = 2; i <= num; i++) {
        if (num % i === 0) {
            count++;
        }
    }

    if (count === 1 && num > 1) {
        console.log(num + " is a Prime Number");
    } else {
        console.log(num + " is NOT a Prime Number");
    }
}

check(21);
check(23);


console.log("------------------------------------------------/n")



// Function to reverse a number -->


function counts(nums) {
    let arr = [];
    for (let i = nums; i > 0; i--) {
        arr.push(i)
    }
    console.log(arr)
}
counts(5);
counts(10); 


function reverseTheNumber(num) {

    let changetoString = num.toString();
    let splitNum = changetoString.split('');
    let reversed = splitNum.reverse().join('')
    return parseInt(reversed, 10)
}
console.log(reverseTheNumber(12345))
console.log(reverseTheNumber(789));


console.log("------------------------------------------------/n")



// Count occurrence of a character -->

function charcount(str, char) {
    let count = 0;
    for (let i = 0; i < str.length; i++) {
        if (str[i] === char)
            count++;
    }
    console.log('Characters ' + char + ' count ' + count)

}
charcount('hello there', 'e');


console.log("------------------------------------------------/n")




// Capitalize the first letter of each word  -->

let words = 'i learn javascript';
let cap = function (letters) {
    let res = words.split(' ')
    let Capitalize = res.map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    return Capitalize;
}
console.log(cap())

console.log("------------------------------------------------/n")



//Generate random OTP (4 digits & 6 digits)  -->


//4 digit otp

let fourDigit = Math.floor(Math.random() * 9999) + 1
console.log(fourDigit + " : 4 Digit otp")


//6 digit otp

let sixDigit = Math.floor(Math.random() * 900000) + 100000
console.log(sixDigit + " : 6 Digit otp")


console.log("------------------------------------------------/n")



// Generate random Passwords. -->


let chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*'
let RandomPass = function () {
    let pass = ''
    for (let i = 0; i < 7; i++) {
        pass += chars[Math.floor(Math.random() * chars.length)]
    }
    console.log('Random Password = ' + pass);
}
RandomPass()


console.log("------------------------------------------------/n")



// Reverse a string -->


let r = () => {
    return s => s.split('').reverse().join('')
};
console.log(r()('help'));


console.log("------------------------------------------------/n")




// Factorial of a number  -->


let n = 5;
let results = 1;
for (let i = 1; i <= n; i++) {
    results *= i;
}
console.log(n + " Factorial : " + results);


console.log("------------------------------------------------/n")



// Count vowels in a string -->



let strings = 'python';
let counting = 0;
for (let i = 0; i < strings.length; i++) {
    let vowel = 'aeiou'
    counting += vowel.includes(strings[i].toLowerCase()) ? 1 : 0;
}
console.log('Vowels count : ' + counting)


console.log("------------------------------------------------/n")




// Check if a number is palindrome -->


let num1 = 121;
let checking = num1;
let reverseValue = 0;

for (let i = num1; i > 0; i = Math.floor(i / 10)) {
    let c = i % 10;
    reverseValue = reverseValue * 10 + c;
}
console.log((checking === reverseValue) ? checking + " is a palindrome" : checking + " is not a palindrome");


console.log("------------------------------------------------/n")



//  Count the number of digits in a number -->


function countings(number) {
    let count = 0;
    for (let n = number; n > 0; n = Math.floor(n / 10)) {
        count++;
    }
    return count;
}

console.log(countings(1234));

console.log("------------------------------------------------/n")
