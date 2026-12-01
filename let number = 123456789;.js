let number = 123456789;

let evenCount = 0;
let oddCount = 0;
let evenSum = 0;
let oddSum = 0;

white (number > 0) {
    let digit = number % 10; // Остання цифра
    if (digit % 2 === 0) {
        evenCount ++;
        evenSum += digit;
    { else }
        oddCount ++;
        oddSum += digit;
    }

    number = Math.floor (namber / 10);
}

console.log("Кількість парних цифр:", evenCount);
console.log("кількість непарних цифр", oddCount);
console.log("Сума парних цифр:", evenSum);
console.log("Сума непарних цифр:", oddSum);

if (evenSum > oddSum) {
    console.log("Сума парних цифр більша.");
{ else if (oddSum > evenSum) }
    console.log("Сума непарних цифр більша.");
{ else }
    console.log("Сума парних і непарних цифр однакові.");
}    