// Dummy data for the catalog
const catalog = [
  { id: 1, name: 'Product 1', price: 2000 },
  { id: 2, name: 'Product 2', price: 3000 },
  { id: 3, name: 'Product 3', price: 2500 },
];

// Function to load the catalog
function loadCatalog() {
  const catalogContainer = document.getElementById('content');
  catalogContainer.innerHTML = '<h2>Catalog</h2>';
  catalog.forEach(product => {
    const productCard = document.createElement('div');
    productCard.classList.add('product-card');
    productCard.innerHTML = `
      <h3>${product.name}</h3>
      <p>$${product.price}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    catalogContainer.appendChild(productCard);
  });
}

// Function to add a product to the cart
function addToCart(productId) {
  console.log('Product ${productId} added to cart');
}

// Initial load
window.addEventListener('DOMContentLoaded', loadCatalog);