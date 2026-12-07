
// BLUSH & CARRY BAG STORE

// WhatsApp number
const WHATSAPP_NUMBER = "2348161825605";

// BAG PRODUCTS
const products = [
    {
        name: "Black Basic Bag",
        image: "black-basic-bag.jpeg",
        price: 54999,
        category: "everyday",
        tag: "Everyday"
    },
    {
        name: "Cherry Mini Bag",
        image: "cherry-mini-bag.jpeg",
        price: 59999,
        category: "special",
        tag: "Mini Style"
    },
    {
        name: "Crochet Bag",
        image: "crochet-bag.jpeg",
        price: 64999,
        category: "special",
        tag: "Special"
    },
    {
        name: "Dino Kids Backpack",
        image: "dino-kids-backpack.jpeg",
        price: 52999,
        category: "school",
        tag: "Kids"
    },
    {
        name: "Fanny Pack",
        image: "fanny-pack.jpeg",
        price: 49999,
        category: "everyday",
        tag: "Everyday"
    },
    {
        name: "Hermes Bag",
        image: "hermes-bag.jpeg",
        price: 189999,
        category: "special",
        tag: "Luxury Style"
    },
    {
        name: "Insulated Lunch Bag",
        image: "insulated-lunch-bag.jpeg",
        price: 51999,
        category: "school",
        tag: "Lunch Time"
    },
    {
        name: "Kids Lunch Box Bag",
        image: "kids-lunch-box-bag.jpeg",
        price: 49999,
        category: "school",
        tag: "Kids"
    },
    {
        name: "Mini Cartoon Bag",
        image: "mini-cartoon-bag.jpeg",
        price: 54999,
        category: "special",
        tag: "Cute Style"
    },
    {
        name: "Princess Pink Bag",
        image: "princess-pink-bag.jpeg",
        price: 59999,
        category: "special",
        tag: "Pink Collection"
    },
    {
        name: "Rolling Trolley Bag",
        image: "rolling-trolley-bag.jpeg",
        price: 89999,
        category: "school",
        tag: "Travel"
    },
    {
        name: "Slim Laptop Sleeve Bag",
        image: "slim-laptop-sleeve-bag.jpeg",
        price: 69999,
        category: "school",
        tag: "Work Ready"
    },
    {
        name: "Small Bag",
        image: "small-bag.jpeg",
        price: 49999,
        category: "everyday",
        tag: "Minimal"
    },
    {
        name: "Small Pink Purse",
        image: "small-pink-purse.jpeg",
        price: 51999,
        category: "special",
        tag: "Pink Collection"
    },
    {
        name: "Spiderman Kids Lunch Bag",
        image: "spiderman-kids-lunch-bag.jpeg",
        price: 54999,
        category: "school",
        tag: "Kids"
    },
    {
        name: "Sports Duffel Bag",
        image: "sports-duffel-bag.jpeg",
        price: 74999,
        category: "everyday",
        tag: "Sports"
    },
    {
        name: "Student Laptop Bag",
        image: "student-laptop-bag.jpeg",
        price: 79999,
        category: "school",
        tag: "Student Choice"
    },
    {
        name: "Tote Bag",
        image: "tote-bag.jpeg",
        price: 59999,
        category: "everyday",
        tag: "Everyday"
    },
    {
        name: "Work Lunch Bag",
        image: "work-lunch-bag.jpeg",
        price: 52999,
        category: "school",
        tag: "Work Ready"
    },
    {
        name: "Blue Basic Bag",
        image: "imagesblue-basic-bag.jpeg",
        price: 56999,
        category: "everyday",
        tag: "Everyday"
    }
];

// HTML ELEMENTS
const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const emptyState = document.getElementById("emptyState");

// FORMAT PRICE IN NAIRA
function formatPrice(price) {
    return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 0
    }).format(price);
}

// CREATE WHATSAPP ORDER LINK
function getWhatsAppLink(product) {
    const message =
        `I'd love to buy ${product.name} for ${formatPrice(product.price)}.`;

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// DISPLAY PRODUCTS
function displayProducts() {

    const searchValue = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;

    const filteredProducts = products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    if (filteredProducts.length === 0) {
        productGrid.innerHTML = "";
        emptyState.hidden = false;
        return;
    }

    emptyState.hidden = true;

    productGrid.innerHTML = filteredProducts.map(product => {

        const categoryName =
            product.category === "school"
                ? "School & Work"
                : product.category === "special"
                ? "Special Styles"
                : "Everyday Bags";

        return `
            <div class="product-card">

                <a
                    class="product-image-wrap"
                    href="${getWhatsAppLink(product)}"
                    target="_blank"
                    rel="noopener"
                    aria-label="Order ${product.name} on WhatsApp"
                >

                    <img
                        src="images/${product.image}"
                        alt="${product.name}"
                        class="product-image"
                        loading="lazy"
                        onerror="this.style.display='none'; this.parentElement.innerHTML='<p style=&quot;padding:20px;text-align:center;color:#b96e83&quot;>Image not found. Check filename.</p>';"
                    >

                    <span class="product-tag">
                        ${product.tag}
                    </span>

                </a>

                <div class="product-info">

                    <p class="product-category">
                        ${categoryName}
                    </p>

                    <h3 class="product-name">
                        ${product.name}
                    </h3>

                    <div class="product-bottom">

                        <span class="product-price">
                            ${formatPrice(product.price)}
                        </span>

                        <a
                            href="${getWhatsAppLink(product)}"
                            target="_blank"
                            rel="noopener"
                            class="order-button"
                        >
                            Order Now ↗
                        </a>

                    </div>

                </div>

            </div>
        `;

    }).join("");
}

// SEARCH FUNCTION
searchInput.addEventListener("input", displayProducts);

// CATEGORY FILTER
categoryFilter.addEventListener("change", displayProducts);

// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("open");
});

// CLOSE MOBILE MENU AFTER CLICKING A LINK
navbar.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("open");
    });
});

// LOAD PRODUCTS WHEN WEBSITE OPENS
displayProducts();
