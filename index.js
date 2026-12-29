const products = [
  { id: 1, name: "Laptop", price: 45000, stock: 5 },
  { id: 2, name: "Mouse", price: 500, stock: 10 },
  { id: 3, name: "Keyboard", price: 1500, stock: 8 },
  { id: 4, name: "Monitor", price: 12000, stock: 0 },
  { id: 5, name: "Headphones", price: 2000, stock: 6 }
];
const cart = [];
console.log(products[0]);
console.log(products[0].name);

console.log(products.length, "products");

const outOfStock = products.find(p => p.stock === 0);

console.log("Out of stock:", outOfStock.name);
console.log("All Products:");

for (let p of products) {
    console.log(p.name + " - Rs." + p.price);
}
console.log("Product Names:");

const names = products.map(p => p.name);

console.log(names);
console.log("Affordable Products:");

const affordable = products.filter(p => p.price <= 2000);

affordable.forEach(p => {
    console.log(p.name + " - Rs." + p.price);
});
console.log("Search Product:");

const product = products.find(p => p.id === 3);

console.log(product);

const result = products.find(p => p.id === 100);

if (result) {
    console.log(result);
} else {
    console.log("Product not found");
}
console.log("Products in Stock:");

const available = products.filter(p => p.stock > 0);

available.forEach(p => {
    console.log(p.name);
});
console.log("Products using Destructuring:");

for (let { name, price } of products) {
    console.log(name + " - Rs." + price);
}

const [first, second] = products;

console.log("First two products:", first.name, second.name);
function addToCart(id) {

    const product = products.find(p => p.id === id);

    if (!product) {
        console.log("Product not found");
    }
    else if (product.stock === 0) {
        console.log("Out of stock");
    }
    else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price
        });

        product.stock--;

        console.log(product.name + " added to cart.");
    }
}

console.log("Shopping Cart:");

addToCart(2);
addToCart(3);
addToCart(4);
addToCart(100);
console.log("Shopping Cart Items:");

cart.forEach(({ name, price }, index) => {
    console.log((index + 1) + ". " + name + " - Rs." + price);
});
function generateBill() {

    let total = 0;

    for (let item of cart) {
        total = total + item.price;
    }

    let discount = total * 0.10;

    let finalTotal = total - discount;

    console.log("Subtotal: Rs." + total.toFixed(2));
    console.log("Discount (10%): Rs." + discount.toFixed(2));
    console.log("Final total: Rs." + finalTotal.toFixed(2));
}

console.log("Final Bill:");

generateBill();
console.log("Task 11: Push Method");

let p = products.map(product => ({ ...product }));

p.push({
    id: 6,
    name: "Charger",
    price: 700,
    stock: 12
});

console.log("Total products:", p.length);
console.log("Last product:", p[p.length - 1].name);
console.log("Task 12: Pop Method");

let p2 = products.map(product => ({ ...product }));

let removed = p2.pop();

console.log("Removed product:", removed.name);
console.log("Remaining products:", p2.length);
console.log("Task 13: Unshift Method");

let p3 = products.map(product => ({ ...product }));

p3.unshift({
    id: 6,
    name: "Charger",
    price: 700,
    stock: 12
});

console.log("First product:", p3[0].name);
console.log("Total products:", p3.length);
console.log("Task 14: Shift Method");

let p4 = products.map(product => ({ ...product }));

let removed14 = p4.shift();

console.log("Removed product:", removed14.name);
console.log("Remaining products:", p4.length);
console.log("Task 15: Slice Method");

let p5 = products.map(product => ({ ...product }));

let result15 = p5.slice(0, 3);

result15.forEach(p => {
    console.log(p.name);
});

console.log("Original length:", p5.length);
console.log("Task 16: Splice Method");

const products16 = products.map(product => ({ ...product }));

const deletedProduct16 = products16.splice(2, 1);

console.log("Removed product:", deletedProduct16[0].name);
console.log("Remaining products:", products16.length);
console.log("Task 17: for...in Method");

const mouse17 = products.find(product => product.id === 2);

for (let key in mouse17) {
    console.log(key + ": " + mouse17[key]);
}
console.log("Task 18: map Method");

const discountedProducts18 = products.map(product => ({
    ...product,
    price: product.price * 0.9
}));

console.log("Discounted Products:");

discountedProducts18.forEach(product => {
    console.log(product.name + " - Rs." + product.price);
});
console.log("Object Manipulation Challenge");

// Create a copy of the Mouse object
const mouseChallenge = { ...products[1] };

// Step 1: Add a new property
mouseChallenge.category = "Electronics";
console.log("After adding category:");
console.log(mouseChallenge);

// Step 2: Update the price
mouseChallenge.price = 550;
console.log("After updating price:");
console.log(mouseChallenge);

// Step 3: Delete the category
delete mouseChallenge.category;
console.log("After deleting category:");
console.log(mouseChallenge);