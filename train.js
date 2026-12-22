// TASK L
// Masala sharti:
// String qabul qiladigan function yozing.
// Har bir so'zni teskari yozing, lekin so'zlar
// ketma-ketligini o'zgartirmang.

function reverseSentence(str) {
  return str
    .split(" ")
    .map(word => word.split("").reverse().join(""))
    .join(" ");
}

// TEST
console.log(reverseSentence("we like coding!"));
