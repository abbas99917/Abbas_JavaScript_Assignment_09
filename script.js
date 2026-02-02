// ==============================Task 1: Add Two Numbers ===============================

// Function to add two numbers
function addNumbers(a, b) {
    return a + b;
}

// Example usage
let result = addNumbers(31, 5);
console.log("Sum:", result); // Output: 8

// Observations in comments
// Function takes two parameters a and b
// return a + b → returns the sum




// =============================== Task 2: Check Even or Odd ===============================

// Function to check if a number is even or odd
function checkEvenOdd(number) {
    if (number % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}

// Example usage
let results = checkEvenOdd(13);
console.log("Number 13 is:", results); // Output: Odd

// Another example
console.log("Number 20 is:", checkEvenOdd(20)); // Output: Even

// Observations in comments
// % operator returns remainder
// If remainder is 0 → Even, else → Odd





// =============================== Task 3: Celsius to Fahrenheit ===============================

// Function to convert Celsius to Fahrenheit
function celsiusToFahrenheit(celsius) {
    let fahrenheit = celsius * 1.8 + 32;
    return fahrenheit;
}

// Example usage
let tempF = celsiusToFahrenheit(0);
console.log("0°C in Fahrenheit is:", tempF); // Output: 32

// Another example
console.log("25°C in Fahrenheit is:", celsiusToFahrenheit(25)); // Output: 77

// Observations in comments
// Formula: F = C * 1.8 + 32
// Function returns converted temperature



// =============================== Task 4: Return Full Name ===============================

// Function to join first name and last name
function getFullName(firstName, lastName) {
    return firstName + " " + lastName;
}

// Example usage
let fullName = getFullName("Ali", "Khan");
console.log("Full Name:", fullName); // Output: Ali Khan

// Another example
console.log("Full Name:", getFullName("Sara", "Ahmed")); // Output: Sara Ahmed

// Observations in comments
// + operator concatenates strings
// Space " " added between first and last name


// =============================== Task 5: Square a Number ===============================

// Function to return the square of a number
function squareNumber(num) {
    return num * num;
}

// Example usage
let squared = squareNumber(4);
console.log("Square of 4 is:", squared); // Output: 16

// Another example
console.log("Square of 7 is:", squareNumber(7)); // Output: 49

// Observations in comments
// num * num → multiplies number by itself to get square


// =============================== Task 6: Count Vowels ===============================

// Function to count vowels in a string
function countVowels(str) {
    let count = 0;
    let vowels = "aeiouAEIOU"; // both lowercase and uppercase

    for (let char of str) {
        if (vowels.includes(char)) {
            count++;
        }
    }
    return count;
}

// Example usage
let vowelsCount = countVowels("Hello");
console.log("Number of vowels in 'Hello':", vowelsCount); // Output: 2

// Another example
console.log("Number of vowels in 'Programming':", countVowels("Programming")); // Output: 3

// Observations in comments
// Loop through each character in string
// vowels.includes(char) checks if character is a vowel


// =============================== Task 7: Find Maximum of Three Numbers ===============================

// Function to find the largest number among three
function findMax(a, b, c) {
    let max = a; // assume a is max initially

    if (b > max) {
        max = b;
    }
    if (c > max) {
        max = c;
    }

    return max;
}

// Example usage
let largest = findMax(3, 9, 5);
console.log("Maximum number is:", largest); // Output: 9

// Another example
console.log("Maximum number is:", findMax(12, 7, 15)); // Output: 15

// Observations in comments
// Compare each number and update max accordingly




// =============================== Task 8: Reverse a String ===============================

// Function to reverse a string
function reverseString(str) {
    let reversed = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}

// Example usage
let reversedStr = reverseString("abc");
console.log("Reversed String of 'abc' is:", reversedStr); // Output: cba

// Another example
console.log("Reversed String of 'Hello' is:", reverseString("Hello")); // Output: olleH

// Observations in comments
// Loop starts from last index and adds characters to reversed string


// =============================== Task 9: Palindrome Check  ===============================

// Function to check if a string is palindrome
function isPalindrome(str) {
    // Convert to lowercase for case-insensitive check
    let lowerStr = str.toLowerCase();
    let reversed = "";

    // Reverse the string
    for (let i = lowerStr.length - 1; i >= 0; i--) {
        reversed += lowerStr[i];
    }

    // Compare original with reversed
    return lowerStr === reversed;
}

// Example usage
console.log("Is 'Madam' a palindrome?", isPalindrome("Madam")); // Output: true
console.log("Is 'Hello' a palindrome?", isPalindrome("Hello")); // Output: false

// Observations in comments
// Convert to lowercase to ignore case differences
// Compare reversed string with original string



// ==============================Task 10: Factorial===============================

// Function to calculate factorial of a number
function factorial(n) {
    let result = 1;

    for (let i = 1; i <= n; i++) {
        result *= i;
    }

    return result;
}

// Example usage
console.log("Factorial of 5 is:", factorial(5)); // Output: 120
console.log("Factorial of 7 is:", factorial(7)); // Output: 5040

// Observations in comments
// Loop multiplies all numbers from 1 to n
// result *= i → multiply result with each number




// =============================== Task 11: Largest Number in Array ===============================


// Function to find the largest number in an array
function largestInArray(arr) {
    let max = arr[0]; // assume first element is largest

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }

    return max;
}

// Example usage
let numbers = [5, 12, 8, 21, 4];
console.log("Largest number is:", largestInArray(numbers)); // Output: 21

// Another example
console.log("Largest number is:", largestInArray([3, 7, 1, 9, 2])); // Output: 9

// Observations in comments
// Loop through the array comparing each element
// Update max if current element is greater



// =============================== Task 12: Return Even Numbers Only ===============================

// Function to get even numbers from an array
function getEvenNumbers(arr) {
    let evenNumbers = [];

    for (let num of arr) {
        if (num % 2 === 0) {
            evenNumbers.push(num);
        }
    }

    return evenNumbers;
}

// Example usage
let numberss = [1, 2, 3, 4, 5, 6];
console.log("Even numbers are:", getEvenNumbers(numberss)); // Output: [2,4,6]

// Another example
console.log("Even numbers are:", getEvenNumbers([7, 8, 10, 13])); // Output: [8,10]

// Observations in comments
// num % 2 === 0 checks if number is even
// push() adds even numbers to a new array






// =============================== Task 13: Sum of Array Numbers ===============================

// Function to sum all numbers in an array
function sumArray(arr) {
    let sum = 0;

    for (let num of arr) {
        sum += num;
    }

    return sum;
}

// Example usage
let number = [1, 2, 3];
console.log("Sum of array numbers:", sumArray(number)); // Output: 6

// Another example
console.log("Sum of array numbers:", sumArray([5, 10, 15])); // Output: 30

// Observations in comments
// Loop through array and add each element to sum





// ===============================Task 13: Calculate Discount Price ===============================

// Function to calculate final price after discount
function calculateDiscountPrice(originalPrice, discountPercent) {
    let discountAmount = (originalPrice * discountPercent) / 100;
    let finalPrice = originalPrice - discountAmount;
    return finalPrice;
}

// Example usage
let price1 = calculateDiscountPrice(100, 20);
console.log("Final Price after 20% discount:", price1); // Output: 80

// Another example
console.log("Final Price after 15% discount on 500:", calculateDiscountPrice(500, 15)); // Output: 425

// Observations in comments
// discountAmount = originalPrice * discountPercent / 100
// finalPrice = originalPrice - discountAmount




// ===============================Task 14: Generate 4-Digit OTP===============================

// Function to generate random 4-digit OTP
function generateOTP() {
    // Math.random() generates number between 0 and 1
    // Multiply by 9000 → range 0 to 8999
    // Add 1000 → range 1000 to 9999
    let otp = Math.floor(Math.random() * 9000) + 1000;
    return otp;
}

// Example usage
console.log("Your OTP is:", generateOTP());
console.log("Another OTP:", generateOTP());
console.log("Another OTP:", generateOTP());

// Observations in comments
// Math.floor() → removes decimal part
// Math.random() * 9000 + 1000 → ensures 4-digit number




// ===============================Task 15: Count Words in a Sentence ===============================

// Function to count words in a sentence
function countWords(sentence) {
    // Remove extra spaces from start and end
    let trimmed = sentence.trim();

    // Check if the string is empty
    if (trimmed === "") return 0;

    // Split the sentence into words using space
    let words = trimmed.split(/\s+/); // \s+ → handles multiple spaces

    // Return the number of words
    return words.length;
}

// Example usage
let sentence1 = " Hello world ";
console.log(`Number of words in '${sentence1}':`, countWords(sentence1)); // Output: 2

let sentence2 = "This  is   a test sentence";
console.log(`Number of words:`, countWords(sentence2)); // Output: 5







// =============================== Task 16: Student Grade Calculator ===============================

// Function to calculate grade based on marks
function calculateGrade(marks) {
    if (marks >= 90) {
        return "A";
    } else if (marks >= 75) {
        return "B";
    } else if (marks >= 50) {
        return "C";
    } else {
        return "Fail";
    }
}

// Example usage
console.log("Grade for 95 marks:", calculateGrade(95)); // Output: A
console.log("Grade for 80 marks:", calculateGrade(80)); // Output: B
console.log("Grade for 60 marks:", calculateGrade(60)); // Output: C
console.log("Grade for 40 marks:", calculateGrade(40)); // Output: Fail

// Observations in comments
// if → checks highest grade first
// else if → checks subsequent grade ranges
// else → handles marks below 50




// ============================== Task 17: Voting Eligibility ===============================

// Function to check voting eligibility
function checkVotingEligibility(age) {
    if (age >= 18) {
        return "Eligible";
    } else {
        return "Not Eligible";
    }
}

// Example usage
console.log("Age 17 →", checkVotingEligibility(17)); // Output: Not Eligible
console.log("Age 20 →", checkVotingEligibility(20)); // Output: Eligible

// Observations in comments
// if age >= 18 → Eligible
// else → Not Eligible
