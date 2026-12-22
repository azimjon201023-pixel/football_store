const PRODUCTS_API = "https://dummyjson.com";
const safeText = value => String(value ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
let allProducts = [];
let activeCategory = "all";

function productCardMarkup(product, index) {
  const img = product.thumbnail || product.images?.[0] || "";
  const category = (product.category || "").replaceAll("-", " ");
  return `<article class="product-card" data-aos="fade-up" data-aos-delay="${(index % 4) * 45}">
    <div class="product-image-wrap"><img src="${safeText(img)}" alt="${safeText(product.title)}" loading="lazy" onerror="this.style.display='none'"><span class="product-tag">${safeText(category || "football gear")}</span><span class="quick-view">Pitchside pick</span></div>
    <div class="product-meta"><span>${safeText(category || "Gear")}</span><span>★ ${Number(product.rating || 4.5).toFixed(1)}</span></div>
    <h3>${safeText(product.title)}</h3><p class="product-description">${safeText(product.description || "A useful addition to your matchday kit.")}</p>
    <div class="product-bottom"><strong>$${Number(product.price).toFixed(2)}</strong><span class="stock-label">${product.stock > 0 ? "In stock" : "Check availability"}</span></div>
  </article>`;
}
function classify(product) {
  const text = `${product.title} ${product.description} ${product.category}`.toLowerCase();
  if (/ball|football|soccer|cleat|boot|shin guard/.test(text)) return "ball";
  if (/training|fitness|exercise|resistance|jump rope/.test(text)) return "training";
  return "accessories";
}
function renderProducts() {
  const query = document.getElementById("product-search").value.trim().toLowerCase();
  const sort = document.getElementById("sort-products").value;
  let filtered = allProducts.filter(p => {
    const matchesQuery = `${p.title} ${p.description} ${p.category}`.toLowerCase().includes(query);
    return matchesQuery && (activeCategory === "all" || classify(p) === activeCategory);
  });
  if (sort === "price-low") filtered.sort((a,b) => a.price - b.price);
  if (sort === "price-high") filtered.sort((a,b) => b.price - a.price);
  if (sort === "rating") filtered.sort((a,b) => (b.rating || 0) - (a.rating || 0));
  document.getElementById("product-count").textContent = filtered.length;
  const grid = document.getElementById("all-products");
  grid.innerHTML = filtered.length ? filtered.map(productCardMarkup).join("") : `<div class="empty-state">No products match your search. Try another keyword or category.</div>`;
  if (window.AOS) AOS.refresh();
}
async function fetchProducts() {
  const grid = document.getElementById("all-products");
  try {
    // DummyJSON provides live sample catalog data; the category endpoint is tried first.
    let response = await fetch(`${PRODUCTS_API}/products/category/sports-accessories?limit=100`);
    if (!response.ok) response = await fetch(`${PRODUCTS_API}/products?limit=100`);
    if (!response.ok) throw new Error("API request failed");
    const data = await response.json();
    allProducts = data.products || [];
    if (!allProducts.length) throw new Error("No products returned");
    renderProducts();
  } catch (error) {
    grid.innerHTML = `<div class="error-state">Unable to load products. Please check your internet connection and try again.</div>`;
    console.error("Product API error:", error);
  }
}
document.addEventListener("DOMContentLoaded", () => {
  fetchProducts();
  document.getElementById("product-search").addEventListener("input", renderProducts);
  document.getElementById("sort-products").addEventListener("change", renderProducts);
  document.getElementById("category-tabs").addEventListener("click", event => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category;
    document.querySelectorAll(".category-tab").forEach(tab => tab.classList.toggle("active", tab === button));
    renderProducts();
  });
});
