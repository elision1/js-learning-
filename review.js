const city ="Belgrad";
let visit = 0;
visit = visit + 1;
visit = visit + 1;

if(visit >= 2) {
    console.log("Enough visits");
 } else {
    console.log("Not enough");
    }

for (let i = 1; i <= 5; i++) {
   if (i % 2 === 0) {
    console.log("Even",i);
   } else {
    console.log(i);
   }
}


function avg(numbers) {
    if (numbers.length === 0) {
        return 0;
    }
    let total = 0;
    for (let i = 0; i < numbers.length; i++) {
        total += numbers[i];
    }

    return total / numbers.length
}

console.log(avg([10,20,30]));
console.log(avg([]))

const book = {
    title: "Js для чайников",
    pages: 700,
    read: false,
}
function markRead(b) {
    return { ...b, read: true};
}
const book2 = markRead(book);
console.log(book)
console.log(book2)



const items = [
    { id: 10, title: "A", price: 100, inStock: true },
    { id: 11, title: "B", price: 250, inStock: false },
    { id: 12, title: "C", price: 80, inStock: true },
    { id: 13, title: "D", price: 300, inStock: true },
  ];

const cheapInStock = items.filter((item) => item.inStock && item.price <= 200);
console.log(cheapInStock);

const needOnes = cheapInStock.map((item) => `${item.title} - ${item.price}`)
console.log(needOnes);

const twelfth = items.find((item) => item.id === 12);
console.log(twelfth)




