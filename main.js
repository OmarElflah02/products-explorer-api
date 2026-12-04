// DOM
const productsContainer = document.getElementById("products");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const status = document.getElementById("status");
const modal = document.getElementById("modal");
const details = document.getElementById("details");

// State
let allProducts = [];

// 1. Get Products
async function getProducts() {
	try {
		status.textContent = "Loading...";

		const response = await fetch("https://dummyjson.com/products?limit=30");

		if (!response.ok) {
			throw new Error("Something went wrong!");
		}

		const data = await response.json();
		console.log(data);
		

		allProducts = data.products;

		// console.log(data.products);

		renderProducts(allProducts);

		getCategories();

		status.textContent = "";
	} catch (error) {
		status.textContent = error.message;
	}
}

// Start
getProducts();

// 2. Display Products
function renderProducts(products) {
	productsContainer.innerHTML = "";

	if (products.length === 0) {
		status.textContent = "No Products Found!";
		return;
	}

	status.textContent = `${products.length} Products Found`;

	products.forEach((product) => {
		productsContainer.innerHTML += `

            <div class="bg-white p-4 rounded-xl shadow-sm">

                <img
                    src="${product.thumbnail}"
                    class="w-full h-48 object-contain mb-4"
                >

                <h3 class="font-bold text-lg">
                    ${product.title}
                </h3>

                <p class="text-indigo-600 font-bold my-2">
                    $${product.price}
                </p>

                <p class="text-slate-500 text-sm mb-4">
                    ${product.category}
                </p>

                <button
                    onclick="showDetails(${product.id})"
                    class="bg-indigo-600 text-white w-full p-2 rounded-lg">
                    View Details
                </button>

            </div>

        `;
	});
}

// 3. Get Categories
async function getCategories() {
	try {
		const response = await fetch("https://dummyjson.com/products/category-list");

		if (!response.ok) {
			throw new Error("Failed to load categories");
		}

		const categories = await response.json();

		categories.forEach((category) => {
			categorySelect.innerHTML += `
                <option value="${category}">
                    ${category}
                </option>
            `;
		});
	} catch (error) {
		console.log(error.message);
	}
}

// 4. Search & Filter
function filterProducts() {
	const searchValue = searchInput.value.toLowerCase();

	const categoryValue = categorySelect.value;

	const filtered = allProducts.filter((product) => {
		const matchesSearch = product.title.toLowerCase().includes(searchValue);

		const matchesCategory = categoryValue === "" || product.category === categoryValue;

		return matchesSearch && matchesCategory;
	});

	renderProducts(filtered);
}

searchInput.addEventListener("input", filterProducts);

categorySelect.addEventListener("change", filterProducts);

// 5. Product Details
async function showDetails(id) {
	try {
		modal.classList.remove("hidden");
		modal.classList.add("flex");

		details.innerHTML = "Loading...";

		const response = await fetch(`https://dummyjson.com/products/${id}`);

		if (!response.ok) {
			throw new Error("Product not found");
		}

		const product = await response.json();

		details.innerHTML = `

            <img
                src="${product.thumbnail}"
                class="w-full h-48 object-contain mb-4"
            >

            <h2 class="text-2xl font-bold">
                ${product.title}
            </h2>

            <p class="text-slate-500 my-3">
                ${product.description}
            </p>

            <p class="text-indigo-600 font-bold text-xl">
                $${product.price}
            </p>

            <p class="mt-2">
                Rating: ${product.rating}
            </p>

        `;
	} catch (error) {
		details.textContent = error.message;
	}
}

// 6. Close Modal
document.getElementById("closeModal").addEventListener("click", () => {
	modal.classList.add("hidden");
	modal.classList.remove("flex");
});

// Escape Key
document.addEventListener("keydown", (e) => {
	if (e.key === "Escape") {
		modal.classList.add("hidden");
	}
});

// Outside Click
modal.addEventListener("click", (e) => {
	if (e.target === modal) {
		modal.classList.add("hidden");
	}
});
