let numbers = [100, 200, 300, 400];
let sum = 0;
for (let i of numbers) {
  console.log(i);
}

for (let index in numbers) {
  console.log(index);
}

for (let i = 0; i < numbers.length; i += 2) {
  sum += numbers[i];
}
console.log(sum);
