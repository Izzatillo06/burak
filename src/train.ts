/**
 Traditional Api
 Res Api
 GraphQL Api
 ...
 */




/* Project Standarts:
-Logging standards
-Naming standards:
    function, method,variable => CAMEL
    class => PASCAL
    folder => KEBAB
    css => SNAKE
  - Error handling

*/




// TASK N:
// Shunday function yozing, u string qabul qilsin
// va string palindrom ekanligini aniqlab,
// boolean qiymat qaytarsin.
// MASALAN: palindromCheck("dad") return true;
// palindromCheck("son") return false;

// function palindromCheck(str: string): boolean {
//     return str === str.split("").reverse().join("");
// }

// console.log(palindromCheck("dad"));
// console.log(palindromCheck("son"));




// TASK M:

// Shunday function yozing, u raqamlardan tashkil topgan array
// qabul qilsin va array ichidagi har bir raqam uchun raqamni
// ozi va hamda osha raqamni kvadratidan tashkil topgan object
// hosil qilib, hosil bolgan objectlarni array ichida qaytarsin.

// MASALAN: getSquareNumbers([1, 2, 3]) return
// [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}];

// function getSquareNumbers(arr: number[]) {
//   return arr.map(num => ({
//     number: num,
//     square: num * num
//   }));
// }

// console.log(getSquareNumbers([1, 2, 3]));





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
