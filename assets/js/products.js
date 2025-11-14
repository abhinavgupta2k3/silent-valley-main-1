
(function (window) {
  
  
  window.products = [

     {
     id: 1,
      name: "Organic Leaf Tea -100g",
     price: 120,
     quantity: "100g",
      defaultImage: "./assets/images/products/organicleaftea1.png",
     hoverImage: "./assets/images/products/orglftea2-removebg-preview.png",
     rating: 4.6
     },

     
     {
     id: 2,
      name: "Black Hair Oil - 100ml",
     price: 190,
     quantity: "100ml",
      defaultImage: "./assets/images/products/blkhair1.png",
     hoverImage: "./assets/images/products/blkhair2-removebg-preview.png",
     rating: 4.6
     },
     
     {
     id: 3,
      name: "Vericos Rekief Oil - 100ml",
     price: 190,
     quantity: "100ml",
      defaultImage: "./assets/images/products/vericos1-removebg-preview.png",
     hoverImage: "./assets/images/products/vericos2-removebg-preview.png",
     rating: 4.6
     },
     
     {
     id: 4,
      name: "Organic Honey - Wild 250g",
     price: 249,
     quantity: "250g",
      defaultImage: "./assets/images/products/honey1-removebg-preview.png",
     hoverImage: "./assets/images/products/honey2-removebg-preview.png",
     rating: 4.6
     },
    
     
     {
     id: 5,
      name: "tribal Secrets -100ml",
     price: 199,
     quantity: "100ml",
      defaultImage: "./assets/images/products/Tribal-Secrets-removebg-preview.png",
     hoverImage: "./assets/images/products/Tribal-Secrets-2-removebg-preview.png",
     rating: 4.6
     },
    
      {
     id: 6,
      name: "Winter Green Oil - 100ml",
     price: 170,
     quantity: "100ml",
      defaultImage: "./assets/images/products/winter_green_oil_1-removebg-preview.png",
     hoverImage: "./assets/images/products/winter_green_oil_2-removebg-preview.png",
     rating: 4.6
     },
    

      {
     id: 7,
      name: "Rasanadhi Choornam-15gm",
     price: 50,
     quantity: "15gm",
      defaultImage: "./assets/images/products/rasanadhi1-removebg-preview.png",
     hoverImage: "./assets/images/products/rasanadhi2-removebg-preview.png",
     rating: 4.6
     },

    
    
  ];

  // Simple renderer: injects product cards into a container matching selector.
  // It uses the same structure used by index.html's product grid 'showcase' card.
  window.renderProducts = function renderProducts(selector = '.product-grid', limit = 0) {
    const container = document.querySelector(selector);
    if (!container) return;
  const productsList = window.products || [];
  const list = limit > 0 ? productsList.slice(0, limit) : productsList;

    container.innerHTML = '';
    list.forEach(p => {
      const div = document.createElement('div');
      div.className = 'showcase';

      // build WhatsApp buy link (Indian number without +, with encoded message)
      const waNumber = '919744163008';
      const waMessage = encodeURIComponent(`I'm interested in buying ${p.name} (₹${p.price}). Please assist.`);
      const waLink = `https://wa.me/${waNumber}?text=${waMessage}`;

      div.innerHTML = `\n        <div class="showcase-banner">\n          <img src="${p.defaultImage}" alt="${p.name}" width="300" class="product-img default">\n          <img src="${p.hoverImage}" alt="${p.name}" width="300" class="product-img hover">\n          ${p.badge ? `<p class="showcase-badge">${p.badge}</p>` : ''}\n        </div>\n        <div class="showcase-content">\n          <a href="#" class="showcase-category">${p.name}</a>\n          <div class="showcase-rating">\n            ${[1,2,3,4,5].map(n => n <= Math.floor(p.rating) ? '<ion-icon name="star"></ion-icon>' : (n - p.rating < 1 ? '<ion-icon name="star-half-outline"></ion-icon>' : '<ion-icon name="star-outline"></ion-icon>')).join('')}\n          </div>\n          <div class="price-box">\n            <p class="price">Price:\u20B9 ${p.price} <br> Quantity:${p.quantity}</p>\n          </div>\n          <div class="product-actions">\n            <a class="buy-btn" href="${waLink}" target="_blank" rel="noopener">Buy Now</a>\n          </div>\n        </div>\n      `;

      container.appendChild(div);
    });
  };

  // Render a small list for the sidebar (best-sellers). By default picks the
  // first `limit` products or the highest rated if present.
  window.renderSidebarProducts = function renderSidebarProducts(selector = '.showcase-container', limit = 4) {
    const container = document.querySelector(selector);
    if (!container) return;
    const productsList = window.products || [];
    // pick top-rated first, fallback to first items
    const sorted = productsList.slice().sort((a, b) => (b.rating || 0) - (a.rating || 0));
    const list = sorted.slice(0, limit);

    container.innerHTML = '';
    list.forEach(p => {
      const div = document.createElement('div');
      div.className = 'showcase';
      const waNumber = '919744163008';
      const waMessage = encodeURIComponent(`I'm interested in buying ${p.name} (₹${p.price}). Please assist.`);
      const waLink = `https://wa.me/${waNumber}?text=${waMessage}`;

      div.innerHTML = `
        <a href="#" class="showcase-img-box">
          <img src="${p.defaultImage}" alt="${p.name}" width="75" height="75" class="showcase-img">
        </a>
        <div class="showcase-content">
          <a href="#"><h4 class="showcase-title">${p.name}</h4></a>
          <div class="showcase-rating">
            ${[1,2,3,4,5].map(n => n <= Math.floor(p.rating || 0) ? '<ion-icon name="star"></ion-icon>' : '<ion-icon name="star-outline"></ion-icon>').join('')}
          </div>
          <div class="price-box">
            <p class="price">Price: &#8377 ${p.price}</p>
          </div>
          <div class="product-actions">
            <a class="buy-btn" href="${waLink}" target="_blank" rel="noopener">Buy Now</a>
          </div>
        </div>
      `;
      container.appendChild(div);
    });
  };

  // Auto-render when DOM is ready (only if there are products)
  document.addEventListener('DOMContentLoaded', function () {
    try {
      const hasProducts = Array.isArray(window.products) && window.products.length > 0;
      if (hasProducts) {
        // render main grid (first 12)
        window.renderProducts('.product-grid', 12);
        // render sidebar best-sellers (first 4 by rating)
        window.renderSidebarProducts('.showcase-container', 4);
      }
    } catch (e) {
     
      console.error('renderProducts error:', e);
    }
  });

  
  (function tryImmediateRender() {
    try {
      const hasProducts = Array.isArray(window.products) && window.products.length > 0;
      if (document.readyState !== 'loading' && hasProducts) {
        console.debug('products.js: immediate render (document.readyState=', document.readyState, ')', 'products length=', window.products.length);
        window.renderProducts('.product-grid', 12);
        window.renderSidebarProducts('.showcase-container', 4);
      } else if (!hasProducts) {
        console.debug('products.js: no products found (window.products.length=', window.products.length, ')');
      }
    } catch (err) {
      console.error('products.js immediate render error:', err);
    }
  })();

})(window);
