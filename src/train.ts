// MIT TASK Q:
//
// Shunday function yozing, u 2 ta parametrga ega bo'lib
// birinchisi object, ikkinchisi string bo'lsin.
// Agar qabul qilinayotgan ikkinchi string, objectning
// biror bir propertysiga mos kelsa, true,
// aks holda false qaytarsin.
//
// MASALAN:
// hasProperty({ name: "BMW", model: "M3" }, "model");
// return true;

function hasProperty(obj: object, key: string): boolean {
  return Object.keys(obj).includes(key);
}

console.log(hasProperty({ name: "BMW", model: "M3" }, "model"));
console.log(hasProperty({ name: "BMW", model: "M3" }, "color"));





/**Traditional Api => SSR => EJS
 Modern FD => SPA => REACT 
 */


// MIT TASK P
// Parametr sifatida yagona object qabul qiladigan function yozing.
// Qabul qilingan objectni nested array sifatida convert qilib qaytarsin.
//
// MASALAN: objectToArray({ a: 10, b: 20 })
// return [['a', 10], ['b', 20]]

// function objectToArray(obj: object): [string, unknown][] {
//   return Object.entries(obj);
// }

// console.log(objectToArray({ a: 10, b: 20 }));




// MIT TASK O:
// Shunday function yozing va u har xil qiymatlardan iborat array qabul qilsin.
// Va array ichidagi sonlar yig'indisini hisoblab chiqqan javobni qaytarsin.

// MASALAN: calculateSumOfNumbers([10, "10", {son: 10}, true, 35]);
// return 45

// function calculateSumOfNumbers(arr: unknown[]): number {
//   let sum = 0;

//   for (const item of arr) {
//     if (typeof item === "number") {
//       sum += item;
//     }
//   }

//   return sum;
// }

// console.log(calculateSumOfNumbers([10, "10", { son: 10 }, true, 35]));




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
