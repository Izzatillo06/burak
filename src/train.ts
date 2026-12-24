// TASK M:

// Shunday function yozing, u raqamlardan tashkil topgan array
// qabul qilsin va array ichidagi har bir raqam uchun raqamni
// ozi va hamda osha raqamni kvadratidan tashkil topgan object
// hosil qilib, hosil bolgan objectlarni array ichida qaytarsin.

// MASALAN: getSquareNumbers([1, 2, 3]) return
// [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}];

function getSquareNumbers(arr: number[]) {
  return arr.map(num => ({
    number: num,
    square: num * num
  }));
}

console.log(getSquareNumbers([1, 2, 3]));


// TASK L
// Masala sharti:
// String qabul qiladigan function yozing.
// Har bir so'zni teskari yozing, lekin so'zlar
// ketma-ketligini o'zgartirmang.

// function reverseSentence(str: string) {
//   return str
//     .split(" ")
//     .map((word: string) => word.split("").reverse().join(""))
//     .join(" ");
// }

// // TEST
// console.log(reverseSentence("we like coding!"));
