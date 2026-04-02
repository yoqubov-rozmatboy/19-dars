function oddEven(num) {
    // agar son 2ga bolinganda qoldiq 0 bo'lsa, u "Even" (juft) bo'ladi, aks holda "Odd" (toq) bo'ladi
    if (num % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}  

oddEven(1); // "Odd"
oddEven(2); // "Even"     


function makeUppercase (str) {
    // berilgan stringni katta harflarga aylantiradi
    return str.toUpperCase();
}

console.log(makeUppercase('str')); // "HELLO"