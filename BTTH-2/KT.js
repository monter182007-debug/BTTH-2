let stringStudents = "Quý, Nam, Lan, Hùng, Nam";
let students = stringStudents.split(", ");
let reverseStudents = students.reverse();
console.log(reverseStudents);
let name = "Lan";
let check = students.indexOf(name);
if (check !== 1) {
  console.log("Ten Lan ton tai trong mang");
} else {
  console.log("Ten Lan ko ton tai trong mang");
}
let name2 = "Nam";
let checkName = students.indexOf("Nam");
console.log(`${checkName}`);
