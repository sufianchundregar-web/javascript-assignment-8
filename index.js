// Q:1
// var book = ["English","Urdu","Math","Islamiat","Physics","Chemistry","Bioilogy","ComputerSciense"]
// var user =+prompt("choose one of the following \n(1)Issue Book \n(2)Return Book \n(3)Search Book \n (4) Show all books")
// var matchFound = false
// if (user === 1) {
// var user2 =prompt("Enter the book name")
// for (var index = 0; index < book.length; index++) {
//     if (book[index] === user2) {
//         book.splice("index,1")
//         console.log("Book issued successfully");
//         matchFound = true
        
//     }
    
// }if (matchFound === false) {
//     console.log("Book not available");
    
// }
    
// }else if (user === 2) {
//     var user3 = prompt("Enter the book name")
//     book.push(user3)
//     console.log(book);
    
// }else if (user === 3) {
//     var match = false
//    var user4 =prompt("Enter the search book name")
//     for (var j = 0; j < book.length; j++) {
//      if (user4.toLocaleLowerCase()===book[j].toLocaleLowerCase()) {
//         console.log(book[j]);
        
//         alert("Book exists in library")
//         match =true
//         break;
//      }
        
//     }
//     if (match===false) {
//         alert("Book not exists")
//     }
// }else if (user===4) {
//     for (var k = 0; k < book.length; k++) {
//         console.log(book[k]);
        
        
//     }
// }
// Q:2
// var game = Math.floor(Math.random()*20)+1;
// var chance = 5;
// var attempts = 0;
// var  matchFound = false

// for (var i = 0; i <= chance; i++) {
//     attempts++;
//       var inputnumber=+prompt("chance "+i+"of"+chance+": \n 1 se 20 ke darmiyan koi ek number guess kare")

//   if (inputnumber === game) {
//     alert("Congratulations!You won")
//     alert("Ap ne"+attempts+"attamed sahi guess kiya")
//     matchFound =true
//     break;
//   }else{
//     if( i < chance) {
//       alert("galat gawab dobara koshish kare")  
//     }
//   }
    
// }if (matchFound === false) {
//     alert("Better luck Next time")
//     alert("Correct number:"+game)
//     alert("Attempts used:"+attempts)
// }

// Q:3
var seats = [1,2,3,4,5,6,9,10,11,12,13,14,15]
var user = +prompt("choose one of the following \n1) Bookseat \n2) Cancelbooking \n3) Show available seats")
var bseat = [7,8]
matchfound = false
if (user===1) {
  var user1 =+prompt("Enter the seat number")
for (var i = 0; i < seats.length; i++) {
  if (seats[i]===user1) {
    seats.splice(i,1)
    bseat.push(user1)
    alert("your booking successfully")
    matchfound = true
    break;
  }
  
}if (matchfound===false) {
  alert("Seat already booked")
}
}else if (user === 2) {
  var user2 = +prompt("Enter the seat number to cancel")
  for (var j = 0; j < bseat.length; j++) {
    if (user2 ===bseat[j] ) {
      bseat.splice(j, 1)
      seats.push(user2)
          alert("Booking cancelled!\nAvailable seats: " + seats + "\nBooked seats: " + bseat);
          matchfound =true
          break;
    }
    
  }if (matchfound===false) {
    alert("This seat is not booked")
  }
}else if (user === 3) {
  for (var k = 0; k < seats.length; k++) {
    console.log("Available book seats"+seats[k]);
    
    
  }
}
