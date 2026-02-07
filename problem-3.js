
function finalScore (omr) {
  let right; 
  let wrong; 
  let skip;  
  
  if(totalScore == 100){
    return true;
  }else {
    return false;
  }

}

const finalResultScore = finalScore({ right: 50, wrong: 10, skip: 40 });
console.log(finalResultScore);