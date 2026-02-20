var letterCombinations = function (digits) {
  let results = [];
  const map = new Map([
    ["0", ""],
    ["1", ""],
    ["2", "abc"],
    ["3", "def"],
    ["4", "ghi"],
    ["5", "jkl"],
    ["6", "mno"],
    ["7", "pqrs"],
    ["8", "tuv"],
    ["9", "wxyz"],
  ]);

  // Split inputs into single digits. ["2", "3" ...]
  const digs = digits.split("");
  let letters = [];

  for (let i = 0; i < digs.length; i++) {
    // Parse each digit into its correspondent letters. [["a", "b", "c"], ["d", "e", "f"] ...]
    letters.push(map.get(digs[i]).split(""));
  }

  // Call the function to calculate the possibilities.
  results = recursiveFunction(letters);

  return results;
};

var recursiveFunction = function (letters) {
  const res = [];

  // If the size of Array is equal to 1, it means the minimal letters' combinations were found already.
  if (letters.length === 1) {
    return letters[0];
  }

  // Call a recursive again if there are still more than one combination that must be found.
  const abs = recursiveFunction(letters.splice(1));
  
  // Once the first minimal combination was found, parse the rest of possible combinations.
  for (let i = 0; i < letters[0].length; i++) {
    for(let j = 0; j < abs.length; j++){
        res.push(letters[0][i] + abs[j]);
    }
  }
  
  return res;
};

const digits = "2345";
console.log(letterCombinations(digits));
