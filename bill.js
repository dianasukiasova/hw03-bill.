// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
// work out each share here
const eachShare = (bill - leftover) / friends;

console.log("Bill:", bill);
console.log("Each share:", eachShare);
console.log("Leftover:", leftover);

// Check if friends count is even or odd using % and ===
const isEvenFriends = (friends % 2) === 0;
console.log("Is friends count even?", isEvenFriends);

// Check two conditions using &&
const canPay = wallet >= eachShare && bill > 0;
console.log("Wallet has enough and bill > 0:", canPay);

// Prints NaN (Not a Number) because string "ten" cannot be converted to number.
console.log(Number("ten"));