<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Smart Shopping Cart</title>

    <style>
        body {
            font-family: Arial, sans-serif;
            background: #f2f4f8;
            padding: 30px;
            text-align: center;
        }

        .container {
            background: white;
            max-width: 650px;
            margin: auto;
            padding: 25px;
            border-radius: 12px;
        }

        h1 {
            color: #2563eb;
        }

        .product {
            padding: 12px;
            margin: 10px;
            background: #eef2ff;
            border-radius: 8px;
        }

        button {
            background: #2563eb;
            color: white;
            border: none;
            padding: 10px 18px;
            border-radius: 6px;
            cursor: pointer;
        }

        #bill {
            margin-top: 20px;
            font-weight: bold;
        }
    </style>
</head>

<body>

<div class="container">

    <h1>Smart Shopping Cart</h1>

    <p>Welcome to our online shopping store!</p>

    <h2>Available Products</h2>

    <div id="products"></div>

    <h2>Shopping Cart</h2>

    <div id="cart"></div>

    <div id="bill"></div>

</div>

<script>
const products = [
    { id: 1, name: "Laptop", price: 45000, stock: 5 },
    { id: 2, name: "Mouse", price: 500, stock: 10 },
    { id: 3, name: "Keyboard", price: 1500, stock: 8 },
    { id: 4, name: "Monitor", price: 12000, stock: 0 },
    { id: 5, name: "Headphones", price: 2000, stock: 6 }
];

const cart = [];

function displayProducts() {
    const container = document.getElementById("products");

    container.innerHTML = "";

    products.forEach(product => {
        container.innerHTML += `
            <div class="product">
                <h3>${product.name}</h3>
                <p>Price: Rs.${product.price}</p>
                <p>Stock: ${product.stock}</p>
                <button onclick="addToCart(${product.id})"
                ${product.stock === 0 ? "disabled" : ""}>
                    Add to Cart
                </button>
            </div>
        `;
    });
}

function addToCart(id) {
    const product = products.find(p => p.id === id);

    if (!product || product.stock <= 0) {
        return;
    }

    cart.push({
        id: product.id,
        name: product.name,
        price: product.price
    });

    product.stock--;

    displayProducts();
    displayCart();
}

function displayCart() {
    const container = document.getElementById("cart");

    container.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {
        container.innerHTML += `
            <p>${index + 1}. ${item.name} - Rs.${item.price}</p>
        `;

        total += item.price;
    });

    const discount = total * 0.10;
    const finalTotal = total - discount;

    document.getElementById("bill").innerHTML = `
        <hr>
        <p>Subtotal: Rs.${total.toFixed(2)}</p>
        <p>Discount (10%): Rs.${discount.toFixed(2)}</p>
        <h3>Final Total: Rs.${finalTotal.toFixed(2)}</h3>
    `;
}

displayProducts();
displayCart();
</script>

</body>
</html>
