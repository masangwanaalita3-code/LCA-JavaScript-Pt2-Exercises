function validateInput(input) {
  try {
    if (input === "" || input === null) {
      throw new Error("Input cannot be empty");
    }
    if (typeof input !== 'number') {
      throw new TypeError("Input must be a number");
    }
    if (input < 0) {
      throw new RangeError("Input must be positive");
    }
    return "Input is valid: " + input;
  } catch (error) {
    return error.name + ": " + error.message;
  }
}

function multipleErrors(num) {
  try {
    if (num === undefined) {
      throw new ReferenceError("Number is not defined");
    }
    if (num < 0) {
      throw new RangeError("Number cannot be negative");
    }
    if (typeof num !== 'number') {
      throw new TypeError("Number must be a number type");
    }
    return 100 / num;
  } catch (error) {
    return error.name + " caught: " + error.message;
  }
}

const stringHelpers = {
  capitalize: function(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  },
  reverse: function(str) {
    return str.split('').reverse().join('');
  },
  countChars: function(str) {
    return str.length;
  },
  removeSpaces: function(str) {
    return str.replace(/\s/g, '');
  }
};

const arrayHelpers = {
  sum: function(arr) {
    let total = 0;
    for (let num of arr) {
      total += num;
    }
    return total;
  },
  findMax: function(arr) {
    return Math.max(...arr);
  },
  filterEven: function(arr) {
    return arr.filter(num => num % 2 === 0);
  },
  doubleAll: function(arr) {
    return arr.map(num => num * 2);
  }
};
