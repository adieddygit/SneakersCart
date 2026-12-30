const products = [
	{
		id: 1,
		name: "Air Jordan 1 Retro",
		brand: "Jordan",
		price: 189,
		image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600",
	},
	{
		id: 2,
		name: "Nike Air Force 1",
		brand: "Nike",
		price: 149,
		image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
	},
	{
		id: 3,
		name: "Dunk Low Retro",
		brand: "Nike",
		price: 169,
		image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600",
	},
	{
		id: 4,
		name: "Classic Runner",
		brand: "Adidas",
		price: 129,
		image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600",
	},
	{
		id: 5,
		name: "Sport Street",
		brand: "Puma",
		price: 99,
		image: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=600",
	},
	{
		id: 6,
		name: "Urban High Top",
		brand: "Jordan",
		price: 219,
		image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600",
	},
	{
		id: 7,
		name: "Adidas Street",
		brand: "Adidas",
		price: 139,
		image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
	},
	{
		id: 8,
		name: "Everyday Runner",
		brand: "Puma",
		price: 89,
		image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600",
	},
];

let selectedBrand = "All";

let cart = JSON.parse(localStorage.getItem("sneakerCart") || "[]");

const productGrid = document.getElementById("product-grid");
const cartItems = document.getElementById("cart-items");

function formatPrice(price) {
	return "GH₵ " + price.toLocaleString("en-GH");
}

function saveCart() {
	localStorage.setItem("sneakerCart", JSON.stringify(cart));
}

function displayProducts() {
	const searchTerm = document
		.getElementById("search-input")
		.value.toLowerCase()
		.trim();

	const filteredProducts = products.filter((product) => {
		const matchesBrand =
			selectedBrand === "All" || product.brand === selectedBrand;

		const matchesSearch =
			product.name.toLowerCase().includes(searchTerm) ||
			product.brand.toLowerCase().includes(searchTerm);

		return matchesBrand && matchesSearch;
	});

	document.getElementById("product-total").textContent =
		`${filteredProducts.length} products`;

	if (filteredProducts.length === 0) {
		productGrid.innerHTML = '<p class="empty-message">No sneaker found.</p>';
		return;
	}

	productGrid.innerHTML = filteredProducts
		.map(
			(product) => `
		<article class="product-card">
		<img src="${product.image}" alt="${product.name}">
		<div class="product-info">
		<h3>${product.name}</h3>
                <p class="brand-name">${product.brand}</p>
                <p class="price">${formatPrice(product.price)}</p>

                <select class="size-select" id="size-${product.id}">
                    <option value="7">Size 7</option>
                    <option value="8">Size 8</option>
                    <option value="9" selected>Size 9</option>
                    <option value="10">Size 10</option>
                    <option value="11">Size 11</option>
                </select>

                <button class="add-button"
                    onclick="addToCart(${product.id})">
                    🛒 Add to Cart
                </button>
            </div>
        </article>
    `,
		)
		.join("");
}

displayProducts();

function addToCart(productId) {
	const product = products.find((item) => item.id === productId);
	const size = document.getElementById(`size-${productId}`).value;

	const existingItem = cart.find(
		(item) => item.id === productId && item.size === size,
	);
	if (existingItem) {
		existingItem.quantity++;
	} else {
		cart.push({
			id: product.id,
			name: product.name,
			brand: product.brand,
			price: product.price,
			image: product.image,
			size: size,
			quantity: 1,
		});
	}

	saveCart();
	displayCart();
}

function changeQuantity(productId, size, amount) {
	const item = cart.find((item) => item.id === productId && item.size === size);

	if (!item) return;

	item.quantity += amount;

	if (item.quantity <= 0) {
		cart = cart.filter(
			(item) => !(item.id === productId && item.size === size),
		);
	}

	saveCart();
	displayCart();
}

function removeItem(productId, size) {
	cart = cart.filter((item) => !(item.id === productId && item.size === size));

	saveCart();
	displayCart();
}

function displayCart() {
	const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

	const totalPrice = cart.reduce(
		(sum, item) => sum + item.price * item.quantity,
		0,
	);

	document.getElementById("cart-count").textContent = totalQuantity;

	document.getElementById("summary-items").textContent = totalQuantity;

	document.getElementById("cart-total").textContent = formatPrice(totalPrice);

	if (cart.length === 0) {
		cartItems.innerHTML =
			'<p class="empty-message">Your cart is empty. Add some sneakers!</p>';
	} else {
		cartItems.innerHTML = cart
			.map(
				(item) => `
			<div class="cart-item">
			<img src="${item.image}" alt="${item.name}">
			<div class="cart-item-details">
				<h4>${item.name}</h4>
				<p>${formatPrice(item.price)}</p>
				<small>Size: ${item.size}</small>

				<div class="quantity-controls">
					<button onclick="changeQuantity(${item.id}, '${item.size}', -1)">-</button>
					<span>${item.quantity}</span>
					<button onclick="changeQuantity(
					${item.id}, '${item.size}', 1)">+</button>
				</div>
			</div>

			<button class="remove-button" onclick="removeItem(${item.id}, '${item.size}')">
				Remove
			</button>
			</div>`,
			)
			.join("");
	}
}

document.getElementById("filters").addEventListener("click", (event) => {
	const button = event.target.closest(".filter");
	if (!button) return;

	selectedBrand = button.dataset.brand;

	document.querySelectorAll(".filter").forEach((filter) => {
		filter.classList.remove("active");
	});

	button.classList.add("active");
	displayProducts();
});

document
	.getElementById("search-button")
	.addEventListener("click", displayProducts);
// document
// 	.getElementById("search-input")
// 	.addEventListener("input", displayProducts);
document.getElementById("checkout-button").addEventListener("click", () => {
	if (cart.length === 0) {
		alert("Your cart is empty!");
		return;
	}

	alert("This is a demo checkout. " + "No payment has been made.");
});
