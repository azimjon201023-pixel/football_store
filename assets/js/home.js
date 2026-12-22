const API_BASE = "https://dummyjson.com";
const money = value => `$${Number(value).toFixed(2)}`;
const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));

function productCard(product, index = 0) {
  const image = product.thumbnail || product.images?.[0] || "";
  const category = (product.category || "football gear").replaceAll("-", " ");
  return `<article class="product-card" data-aos="fade-up" data-aos-delay="${(index % 4) * 70}">
    <a class="product-image-wrap" href="products/index.html" aria-label="Browse ${escapeHTML(product.title)}">
      <img src="${escapeHTML(image)}" alt="${escapeHTML(product.title)}" loading="lazy" onerror="this.style.display='none'">
      <span class="product-tag">${escapeHTML(category)}</span><span class="quick-view">Explore ↗</span>
    </a>
    <div class="product-meta"><span>${escapeHTML(category)}</span><span>★ ${Number(product.rating || 4.5).toFixed(1)}</span></div>
    <h3>${escapeHTML(product.title)}</h3><div class="product-bottom"><strong>${money(product.price)}</strong><a href="products/index.html" aria-label="View products">↗</a></div>
  </article>`;
}

async function loadHomeProducts() {
  const target = document.getElementById("home-products");
  if (!target) return;
  try {
    let response = await fetch(`${API_BASE}/products/category/sports-accessories?limit=4`);
    if (!response.ok) throw new Error("Category unavailable");
    let data = await response.json();
    let items = (data.products || []).slice(0, 4);
    if (!items.length) {
      response = await fetch(`${API_BASE}/products?limit=4`);
      if (!response.ok) throw new Error("Products unavailable");
      data = await response.json(); items = data.products || [];
    }
    target.innerHTML = items.map(productCard).join("") || `<p class="empty-state">No products found right now.</p>`;
    if (window.AOS) AOS.refresh();
  } catch (error) {
    target.innerHTML = `<div class="error-state">We couldn't load the products right now. Please check your connection and refresh the page.</div>`;
    console.error("Product API error:", error);
  }
}
document.addEventListener("DOMContentLoaded", loadHomeProducts);
