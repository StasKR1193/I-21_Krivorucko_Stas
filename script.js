console.log("--- Завдання 1: Простий лічильник ---");
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

console.log("--- Завдання 2: Зворотний відлік ---");
let countdown = 10;
while (countdown >= 1) {
  console.log(countdown);
  countdown--;
}
console.log("Старт!");

console.log("--- Завдання 3: Парні числа ---");
for (let i = 2; i <= 20; i += 2) {
  console.log(i);
}

console.log("--- Завдання 4: Сума чисел ---");
let sum = 0;
for (let i = 1; i <= 10; i++) {
  sum += i;
}
console.log("Сума: " + sum);

console.log("--- Завдання 5: Таблиця множення на 5 ---");
for (let i = 1; i <= 10; i++) {
  console.log(`5 × ${i} = ${5 * i}`);
}

console.log("--- Завдання 6: Перебір символів рядка ---");
let word = "JavaScript";
for (const char of word) {
  console.log(char);
}

console.log("--- Завдання 7: Завершення циклу — break ---");
for (let i = 1; i <= 20; i++) {
  if (i === 6) {
    break;
  }
  console.log(i);
}