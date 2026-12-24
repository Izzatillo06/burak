// TASK L
// Masala sharti:
// String qabul qiladigan function yozing.
// Har bir so'zni teskari yozing, lekin so'zlar
// ketma-ketligini o'zgartirmang.

function reverseSentence(str: string) {
  return str
    .split(" ")
    .map((word: string) => word.split("").reverse().join(""))
    .join(" ");
}

// TEST
console.log(reverseSentence("we like coding!"));
