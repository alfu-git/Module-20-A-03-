// Problem-01: New Price for Eid Sale //
function newPrice(currentPrice , discount ) {
  if ((typeof currentPrice !== 'number' || typeof discount !== 'number') || (discount < 0 || discount > 100)) {
    return 'Invalid';
  }

  const discountAmount = (currentPrice / 100) * discount;
  const finalPrice = currentPrice - discountAmount;

  return finalPrice.toFixed(3);
}

console.log(newPrice(30, 80));


// Problem-02: OTP Validation for Zapshift //
function validOtp(otp) {
  if (typeof otp !== 'string') {
    return 'Invalid';
  }

  if (otp.length === 8 && otp.startsWith('ph-')) {
    return true;
  } else {
    return false;
  }
}

console.log(validOtp(true));


// Problem-03: BCS Final Score Calculator //
function finalScore (omr) {
  if (omr.right + omr.wrong + omr.skip !== 100) {
    return 'Invalid';
  }

  const finalMarks = omr.right - (omr.wrong * 0.5);

  return Math.round(finalMarks);
}

const obj = { right: 67, wrong: 23, skip: 10 };
console.log(finalScore(obj));


// Problem-04: Upcoming Gono Vote //
function gonoVote(array) {
  if (Array.isArray(array) !== true) {
    return 'Invalid';
  }

  let winCount = 0;
  let loseCount = 0;

  for (let value of array) {
    if (value.toLowerCase() === 'ha') {
      winCount++;
    }
    else if (value.toLowerCase() === 'na') {
      loseCount++;
    }
  }

  if (winCount > loseCount) {
    return true;
  } 
  else if (winCount === loseCount) {
    return 'equal';
  } 
  else {
    return false;
  }
}

const arr = ["ha", "na", "ha"];
console.log(gonoVote(arr));


// Problem-05: Text Analyzer for an AI Company //
function  analyzeText(str) {
  if (typeof str !== 'string' || str.trim() === '') {
    return 'Invalid';
  }

  let longWords = '';
  let count = 0;
  let longWordsArr = str.split(' ');

  for (let longWordArr of longWordsArr) {
    if (longWords.length < longWordArr.length) {
      longWords = longWordArr;
    }
  }

  let letters = str.split('');

  for (let letter of letters) {
    if (letter !== ' ') {
      count++;
    }
  }

  return {
    longwords: longWords , token: count
  };
}

const str = "I am  a little honest person";
// console.log(analyzeText(str));