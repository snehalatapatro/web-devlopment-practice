let products = [
    { name: "Laptop", price: 50000 },
    { name: "Mouse", price: 500 },
    { name: "Keyboard", price: 1200 },
    { name: "Headphones", price: 800 },
    { name: "Monitor", price: 10000 }
];

// 1. Display all product names
products.forEach(product => {
    console.log(product.name);
});

// 2. Find products below 1000
let affordable = products.filter(product => {
    return product.price < 1000;
});

console.log("Affordable Products:", affordable);

// 3. Find a particular product
let selected = products.find(product => {
    return product.name === "Laptop";
});

console.log("Selected Product:", selected);

// 4. Get all product prices
let prices = products.map(product => {
    return product.price;
});

console.log("All Prices:", prices);

// 5. Calculate total price
let total = prices.reduce((sum, price) => {
    return sum + price;
}, 0);

console.log("Total Price:", total);