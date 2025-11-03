
for (let i = 1; i < 237; i++) {
  ch(i) && console.log(i);
    
}



function ch(b) {      // function receives a number and checks if the  number is prime 

  for (let j = 2; j < b; j++) {
    if (b % j == 0)
      return false;


  }
  return true;

}