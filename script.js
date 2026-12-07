
// WhatsApp number in international format
const WHATSAPP_NUMBER = "2348161852605";

// All 20 products
const products = [
    {
        name: "Black Basic Bag",
        image: "black-basic-bag.jpeg",
        price: 54999,
        category: "everyday"
    },
    {
        name: "Cherry Mini Bag",
        image: "cherry-mini-bag.jpeg",
        price: 59999,
        category: "special"
    },
    {
        name: "Crochet Bag",
        image: "crochet-bag.jpeg",
        price: 64999,
        category: "special"
    },
    {
        name: "Dino Kids Backpack",
        image: "dino-kids-backpack.jpeg",
        price: 52999,
        category: "school"
    },
    {
        name: "Fanny Pack",
        image: "fanny-pack.jpeg",
        price: 49999,
        category: "everyday"
    },
    {
        name: "Hermes Bag",
        image: "hermes-bag.jpeg",
        price: 189999,
        category: "special"
    },
    {
        name: "Insulated Lunch Bag",
        image: "insulated-lunch-bag.jpeg",
        price: 51999,
        category: "school"
    },
    {
        name: "Kids Lunch Box Bag",
        image: "kids-lunch-box-bag.jpeg",
        price: 49999,
        category: "school"
    },
    {
        name: "Mini Cartoon Bag",
        image: "mini-cartoon-bag.jpeg",
        price: 54999,
        category: "special"
    },
    {
        name: "Princess Pink Bag",
        image: "princess-pink-bag.jpeg",
        price: 59999,
        category: "special"
    },
    {
        name: "Rolling Trolley Bag",
        image: "rolling-trolley-bag.jpeg",
        price: 89999,
        category: "school"
    },
    {
        name: "Slim Laptop Sleeve Bag",
        image: "slim-laptop-sleeve-bag.jpeg",
        price: 69999,
        category: "school"
    },
    {
        name: "Small Bag",
        image: "small-bag.jpeg",
        price: 49999,
        category: "everyday"
    },
    {
        name: "Small Pink Purse",
        image: "small-pink-purse.jpeg",
        price: 51999,
        category: "special"
    },
    {
        name: "Spiderman Kids Lunch Bag",
        image: "spiderman-kids-lunch-bag.jpeg",
        price: 54999,
        category: "school"
    },
    {
        name: "Sports Duffel Bag",
        image: "sports-duffel-bag.jpeg",
        price: 74999,
        category: "everyday"
    },
    {
        name: "Student Laptop Bag",
        image: "student-laptop-bag.jpeg",
        price: 79999,
        category: "school"
    },
    {
        name: "Tote Bag",
        image: "tote-bag.jpeg",
        price: 59999,
        category: "everyday"
    },
    {
        name: "Work Lunch Bag",
        image: "work-lunch-bag.jpeg",
        price: 52999,
        category: "school"
    },
    {
        name: "Blue Basic Bag",
        image: "imagesblue-basic-bag.jpeg",
        price: 56999,
        category: "everyday"
    }
];

// Get the HTML elements
const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const noProducts = document.getElementById("noProducts");

// Format prices in Nigerian Naira
function formatPrice(price) {
    return "₦" + price.toLocaleString("en-NG");
}

// Create and display the product cards
function displayProducts(items) {
    productGrid.innerHTML = "";

    noProducts.hidden = items.length !== 0;

    items.forEach(function(product) {
        const card = document.createElement("article");
        card.className = "product-card";

        // Product image
        const image = document.createElement("img");
        image.className = "product-image";
        image.src = "images/" + product.image;
        image.alt = product.name;
        image.loading = "lazy";

        // If an image cannot be found, show a clear message
        image.onerror = function() {
            image.onerror = null;
            image.alt = product.name + " image unavailable";
            image.style.objectFit = "contain";
            image.style.padding = "20px";
            image.src = "data:image/svg+xml;charset=UTF-8," +
                encodeURIComponent(
                    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300">' +
                    '<rect width="100%" height="100%" fill="#fbe9ee"/>' +
                    '<text x="50%" y="48%" text-anchor="middle" fill="#a94f70" font-size="22">Image not found</text>' +
                    '<text x="50%" y="60%" text-anchor="middle" fill="#49383d" font-size="16">' +
                    product.name +
                    '</text></svg>'
                );
        };

        // Product information
        const info = document.createElement("div");
        info.className = "product-info";

        const name = document.createElement("h3");
        name.className = "product-name";
        name.textContent = product.name;

        const price = document.createElement("p");
        price.className = "product-price";
        price.textContent = formatPrice(product.price);

        // WhatsApp order message
        const message = "Hello! I'd love to buy the " +
            product.name + " for " + formatPrice(product.price) + ".";

        const orderButton = document.createElement("a");
        orderButton.className = "order-button";
        orderButton.textContent = "Order on WhatsApp";
        orderButton.href =
            "https://wa.me/" + WHATSAPP_NUMBER +
            "?text=" + encodeURIComponent(message);
        orderButton.target = "_blank";
        orderButton.rel = "noopener noreferrer";

        // Put everything inside the product card
        info.appendChild(name);
        info.appendChild(price);
        info.appendChild(orderButton);

        card.appendChild(image);
        card.appendChild(info);

        productGrid.appendChild(card);
    });
}

// Search and category filtering
function filterProducts() {
    const searchText = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;

    const filteredProducts = products.filter(function(product) {
        const matchesName = product.name.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesName && matchesCategory;
    });

    displayProducts(filteredProducts);
}

// Listen for search input
searchInput.addEventListener("input", filterProducts);

// Listen for category selection
categoryFilter.addEventListener("change", filterProducts);

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", function() {
    navbar.classList.toggle("active");
});

// Close mobile navigation after clicking a link
navbar.querySelectorAll("a").forEach(function(link) {
    link.addEventListener("click", function() {
        navbar.classList.remove("active");
    });
});

// Display all 20 bags when the website opens
displayProducts(products);
