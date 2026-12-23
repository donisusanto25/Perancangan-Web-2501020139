// Ambil elemen yang digunakan pada katalog.
const searchInput = document.getElementById("search");
const filterButtons = document.querySelectorAll(".filter");
const products = document.querySelectorAll(".product-card");
const priceRows = document.querySelectorAll("#price-list tr[data-product]");
const resultCount = document.getElementById("result-count");
const emptyState = document.getElementById("empty-state");
const emptyPrice = document.getElementById("empty-price");

let selectedCategory = "semua";

// Pencarian nama dan filter kategori bekerja secara bersamaan.
function filterProducts() {
    const keyword = searchInput.value.trim().toLowerCase();
    const visibleProducts = new Set();

    products.forEach(function (product) {
        const productName = product.dataset.name.toLowerCase();
        const category = product.dataset.category;
        const matchesSearch = productName.includes(keyword);
        const matchesCategory = selectedCategory === "semua" || category === selectedCategory;
        const isVisible = matchesSearch && matchesCategory;

        product.hidden = !isVisible;

        if (isVisible) {
            visibleProducts.add(product.dataset.product);
        }
    });

    // Tabel ikut menampilkan produk yang sesuai dengan pencarian dan filter.
    priceRows.forEach(function (row) {
        row.hidden = !visibleProducts.has(row.dataset.product);
    });

    resultCount.textContent = visibleProducts.size + " produk ditemukan";
    emptyState.hidden = visibleProducts.size !== 0;
    emptyPrice.hidden = visibleProducts.size !== 0;
}

function selectCategory(category) {
    selectedCategory = category;

    filterButtons.forEach(function (button) {
        const isActive = button.dataset.filter === category;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });

    filterProducts();
}

// Pencarian langsung saat pengguna mengetik.
searchInput.addEventListener("input", filterProducts);

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        selectCategory(button.dataset.filter);
    });
});

document.getElementById("reset-filter").addEventListener("click", function () {
    searchInput.value = "";
    selectCategory("semua");
    searchInput.focus();
});

// Formulir minat dan validasi JavaScript.
const form = document.getElementById("interest-form");
const nama = document.getElementById("nama");
const email = document.getElementById("email");
const topik = document.getElementById("topik");
const pesan = document.getElementById("pesan");
const formStatus = document.getElementById("form-status");
const fields = [nama, email, topik, pesan];

function showError(field, message) {
    document.getElementById("error-" + field.id).textContent = message;
    field.setAttribute("aria-invalid", message ? "true" : "false");
}

function validateField(field) {
    let error = "";
    const value = field.value.trim();

    if (field === nama && value.length < 2) {
        error = "Nama wajib diisi minimal 2 karakter.";
    } else if (field === email && (!value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || field.validity.typeMismatch)) {
        error = "Masukkan alamat email yang valid.";
    } else if (field === topik && !["pemesanan", "informasi-produk", "kemitraan"].includes(value)) {
        error = "Silakan pilih topik pertanyaan.";
    } else if (field === pesan && value.length < 10) {
        error = "Pesan wajib diisi minimal 10 karakter.";
    }

    showError(field, error);
    return error === "";
}

// Perbaiki pesan kesalahan saat pengguna mengedit input.
fields.forEach(function (field) {
    const eventName = field === topik ? "change" : "input";

    field.addEventListener(eventName, function () {
        if (field.getAttribute("aria-invalid") === "true") {
            validateField(field);
        }
        formStatus.hidden = true;
    });
});

// Data keranjang diambil langsung dari kartu produk agar harga tetap konsisten.
const productData = new Map(Array.from(products, product => [
    product.dataset.product,
    {
        name: product.dataset.name,
        price: Number(product.dataset.price)
    }
]));

const cart = new Map();
const cartItems = document.getElementById("cart-items");
const cartEmpty = document.getElementById("cart-empty");
const cartStatus = document.getElementById("cart-status");
const formatRupiah = amount => "Rp " + amount.toLocaleString("id-ID");

// Simpan jumlah produk di browser, tanpa memerlukan database.
try {
    const saved = JSON.parse(localStorage.getItem("gongsir-cart") || "{}");
    for (const [id, qty] of Object.entries(saved)) {
        if (productData.has(id) && Number.isInteger(qty) && qty > 0 && qty <= 999) {
            cart.set(id, qty);
        }
    }
} catch (error) {
    // Website tetap dapat digunakan ketika penyimpanan browser tidak tersedia.
}

function cartTotal() {
    return [...cart].reduce((total, [id, qty]) => total + productData.get(id).price * qty, 0);
}

function renderCart() {
    cartItems.replaceChildren();
    cartEmpty.hidden = cart.size > 0;
    document.getElementById("cart-count").textContent = [...cart.values()].reduce((sum, qty) => sum + qty, 0);
    document.getElementById("cart-total").textContent = formatRupiah(cartTotal());

    for (const [id, qty] of cart) {
        const product = productData.get(id);
        const row = document.createElement("div");
        row.className = "cart-item";
        // Nama produk berasal dari data HTML yang kita definisikan sendiri.
        row.innerHTML = `
            <div>
                <p class="cart-item-name">${product.name}</p>
                <p class="cart-item-price">${formatRupiah(product.price)} / produk</p>
                <button type="button" class="remove-item" data-action="remove" aria-label="Hapus ${product.name}">Hapus</button>
            </div>
            <div class="quantity">
                <button type="button" data-action="minus" aria-label="Kurangi ${product.name}">−</button>
                <span>${qty}</span>
                <button type="button" data-action="plus" aria-label="Tambah ${product.name}">+</button>
            </div>
            <strong class="cart-subtotal">${formatRupiah(product.price * qty)}</strong>`;
        row.dataset.product = id;
        cartItems.append(row);
    }
    try {
        localStorage.setItem("gongsir-cart", JSON.stringify(Object.fromEntries(cart)));
    } catch (error) {
        // Abaikan jika penyimpanan lokal tidak tersedia.
    }
}

function updateQuantity(id, quantity) {
    if (quantity <= 0) cart.delete(id);
    else cart.set(id, Math.min(quantity, 999));
    cartStatus.hidden = true;
    renderCart();
}

document.querySelectorAll(".add-cart").forEach(button => {
    button.addEventListener("click", () => {
        const id = button.closest(".product-card").dataset.product;
        updateQuantity(id, (cart.get(id) || 0) + 1);
        document.getElementById("keranjang").scrollIntoView({ behavior: "smooth" });
    });
});

cartItems.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    const id = button.closest(".cart-item").dataset.product;
    const qty = cart.get(id) || 0;
    const action = button.dataset.action;
    updateQuantity(id, action === "remove" ? 0 : qty + (action === "plus" ? 1 : -1));
});

document.getElementById("clear-cart").addEventListener("click", () => {
    cart.clear();
    cartStatus.hidden = true;
    renderCart();
});

function prepareOrder(message) {
    topik.value = "pemesanan";
    pesan.value = message;
    showError(topik, "");
    showError(pesan, "");
    formStatus.hidden = true;
    document.getElementById("kontak").scrollIntoView({ behavior: "smooth" });
    nama.focus({ preventScroll: true });
}

// Pesan sekarang langsung membuka formulir dengan produk yang dipilih.
document.querySelectorAll(".product-order").forEach(button => {
    button.addEventListener("click", () => {
        prepareOrder("Halo Gongsir, saya ingin memesan " + button.dataset.name + ".");
    });
});

// Lanjutkan seluruh keranjang ke formulir pemesanan.
document.getElementById("checkout").addEventListener("click", () => {
    if (cart.size === 0) {
        cartStatus.textContent = "Keranjang masih kosong. Tambahkan produk terlebih dahulu.";
        cartStatus.hidden = false;
        return;
    }
    const summary = [...cart].map(([id, qty]) =>
        "- " + productData.get(id).name + " × " + qty + " = " + formatRupiah(productData.get(id).price * qty)
    );
    prepareOrder("Halo Gongsir, saya ingin memesan:\n" + summary.join("\n") +
        "\nTotal: " + formatRupiah(cartTotal()) + "\nMohon informasi pemesanannya.");
});

renderCart();

form.addEventListener("submit", function (event) {
    event.preventDefault();

    // Validasi semua kolom agar kesalahan dapat terlihat sekaligus.
    const invalidFields = fields.filter(function (field) {
        return !validateField(field);
    });

    formStatus.hidden = false;
    if (invalidFields.length > 0) {
        formStatus.classList.add("error");
        formStatus.textContent = "Mohon lengkapi atau perbaiki kolom yang ditandai.";
        invalidFields[0].focus();
        return;
    }

    // Simulasi pengiriman: belum menggunakan database atau server.
    formStatus.classList.remove("error");
    formStatus.textContent = "Terima kasih, " + nama.value.trim() +
        "! Formulir berhasil divalidasi. Ini adalah simulasi; pesan belum dikirim ke server.";

    form.reset();
    fields.forEach(function (field) {
        showError(field, "");
    });
});

filterProducts();
