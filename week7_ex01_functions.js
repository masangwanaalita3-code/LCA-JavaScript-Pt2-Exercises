function multiply(a, b, c) {
  if (a === b || b === c || a === c) {
    return "Numbers must not be the same";
  }
  return a * b * c;
}
const convertToSeconds = function(minutes) {
  return minutes * 60;
};
function fahrenheitToCelsius(fahrenheit) {
  return (fahrenheit - 32) * 5/9;
}
function reverseString(str) {
  return str.split('').reverse().join('');
}
function countVowels(sentence) {
  const vowels = 'aeiouAEIOU';
  let count = 0;
  for (let i = 0; i < sentence.length; i++) {
    if (vowels.includes(sentence[i])) {
      count++;
    }
  }
  return count;
}
function isPrime(num) {
  if (num < 2) return false;
  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      return false;
    }
  }
  return true;
}