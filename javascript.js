function calculateGrade() {
  // const input = prompt("Enter your finalGpa (0 - 100):");
  // let finalGpa = Number(input);
  if (isNaN(finalGpa) || finalGpa < 0 || finalGpa > 100) {
    console.log("Invalid input! Please enter a number between 0 and 100.");
    return;
  }

  if (finalGpa >= 90) {
    console.log("Excellent 👏");
  } else if (finalGpa >= 75) {
    console.log("Very Good 👍");
  } else if (finalGpa >= 50) {
    console.log("Good 🙂");
  } else {
    console.log("Fail 😢");
  }
}

let n = parseInt(prompt("Enter a number of course"));
var tot2 = 0;
var totCrh = 0;
var finalGpa = 0;
for (var i = 1; i <= n; i++) {
  let subiect = prompt("Enter course name");
  let grade = parseInt(prompt("Enter course grade"));

  let crh = parseInt(prompt("Enter course crh"));
  crh = parseInt(crh);
  // let totcrh+=crh;
  var tot = grade * crh;
  tot2 += tot;
  totCrh += crh;
  calculateGrade();

  finalGpa = tot2 / totCrh;
}
console.log(Number(tot2));
console.log(Number(totCrh));
console.log("Your GPA is: " + finalGpa.toFixed(2));
