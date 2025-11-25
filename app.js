// // question 01 

 var input = +prompt("write a decimal number")

 var iuput_round = Math.round(input)
 var iuput_floor = Math.floor(input)
 var iuput_ceill = Math.ceil(input)

 console.log(iuput_round + ' ==> round ')
 console.log(iuput_floor + ' ==> floor ')
 console.log(iuput_ceill + ' ==> ceil ')


// // question 02

 var input2 = +prompt("write a negetive decimal number")

 var iuput2_round = Math.round(input2)
 var iuput2_floor = Math.floor(input2)
 var iuput2_ceill = Math.ceil(input2)

 console.log(iuput2_round + ' ==> round ')
 console.log(iuput2_floor + ' ==> floor ')
 console.log(iuput2_ceill + ' ==> ceil ')


// question 03

 var num = +prompt("write a negetive number")
 var absolute = Math.abs(num)
 console.log(absolute)


//  question 04

 function rollDice() {
     var dice = Math.floor(Math.random() * 6) + 1;

     document.getElementById('dice').innerText = dice;
 }
 document.getElementById('dice').innerText = 6;


// // question 05

 function toss() {
     var toss = Math.floor(Math.random() * 2 ) + 1 
     if (toss == "1 ") {
         document.getElementById('toss').innerText = "head"
     } else if (toss == "2") {
         document.getElementById('toss').innerText = "tail"

     }

 }


// // question 06

 var num = Math.floor(Math.random() * 100) + 1
 console.log(num)


 // question 08

 var secretNum = Math.floor(Math.random() * 10) + 1 ;
 console.log(secretNum)
 var user_trys = prompt("write a number between 1 to 10")

 if (user_trys == secretNum) {
     alert("congrats")
 } else if (user_trys == secretNum + 1 || user_trys == secretNum - 1 ) {
     alert("you are very close.")
 } else {
     alert("sorry")
 }



