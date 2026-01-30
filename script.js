// Even or Odd Checker
 let number = 20;
 if (number % 2 == 0) {
  console.log(`${number} is an even number`);
  }else {
    console.log(`${number} is an odd number`)
  }
  
  // Sir in this question 1, I used the modulus operator (%) to divide the number by 2 and check the remainder.if the remainder is zero, it means the number is even, so it prints even. if it’s not zero, the number is odd, so it prints odd.
  
  //Age Eligibility Checker 
  let age = 15
  if (age >= 18) {
    console.log("You are eligible to vote")
  } else {
    console.log("You are not eligible to vote ")
  }
  
  // Grade Evaluator
let score = 50; // Any number can be inputted here to check the display, that's why i used this number to check it.
if (score >= 65) {
  console.log("Grade: A");
} else if (score >= 60) {
  console.log("Grade: B");
} else if (score >= 50) {
  console.log("Grade: C");
} else {
  console.log("Grade: Fail");
}

// Login Validation 
let username = "admin";
let password = "1234";
if (username === "admin" && password === "1234") {
  console.log(`Login successful`);
} else {
  console.log(`Invalid credentials`);
}

// This is the object
let product = {
  name: "Bags",
  price: 20000,
  isMember: true
};

// Product Discount Calculator
let finalPrice;


if (product.isMember === true) {
  finalPrice = product.price - (product.price * 0.10); // 10% discount
} else {
  finalPrice = product.price; 
}

// This will display the final price
console.log(finalPrice);