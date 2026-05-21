function sum(a,b) {
    return a + b;
}

console.log("sum(5,3) = ", sum(5,3));

const numbers = [3,7,10,2,8];

let total = 0;
for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
}
console.log("Total sum of massive: ", total);

const user = {
    name: "Dima",
    age: 17,
    country: "Serbia",
}
console.log(`User: ${user.name}, age: ${user.age}, country: ${user.country}`);

function getAccesMessage(age) {
    if (age >=18) {
        return "Acces allowed";
    }
    return "Acces denied";
}
console.log(getAccesMessage(user.age));