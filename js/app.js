/* LUXORA FASHION — store behaviour: mobile nav, search, product
   rendering/filtering, wishlist and cart with localStorage persistence.
   Demo only: checkout shows a confirmation, no payment is processed. */

(function () {
  "use strict";

  var PRODUCTS = window.LUXORA_PRODUCTS || [];
  var CART_KEY = "luxora_cart";
  var WISH_KEY = "luxora_wishlist";

  /* ---------- Storage helpers (fail safely if storage is blocked) ---------- */
  function load(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
  }

  var cart = load(CART_KEY, []);        // [{id, qty}]
  var wishlist = load(WISH_KEY, []);    // [id]

  /* ---------- Element handles ---------- */
  var productGrid = document.getElementById("productGrid");
  var emptyMsg = document.getElementById("emptyMsg");
  var cartCount = document.getElementById("cartCount");
  var wishCount = document.getElementById("wishlistCount");
  var drawer = document.getElementById("cartDrawer");
  var drawerOverlay = document.getElementById("drawerOverlay");
  var drawerBody = document.getElementById("drawerBody");
  var drawerFoot = document.getElementById("drawerFoot");
  var drawerTitle = document.getElementById("drawerTitle");
  var cartTotal = document.getElementById("cartTotal");
  var toast = document.getElementById("toast");
  var toastTimer = null;
  var activeFilter = "all";
  var searchQuery = "";

  /* ---------- Toast ---------- */
  function showToast(message) {
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, 2600);
  }

  /* ---------- Product rendering ---------- */
  function productMatches(p) {
    var inFilter =
      activeFilter === "all" ||
      p.category === activeFilter ||
      (activeFilter === "new" && p.tags.indexOf("new") !== -1) ||
      (activeFilter === "sale" && p.tags.indexOf("sale") !== -1);
    var inSearch = !searchQuery ||
      p.name.toLowerCase().indexOf(searchQuery) !== -1 ||
      p.category.toLowerCase().indexOf(searchQuery) !== -1;
    return inFilter && inSearch;
  }

  function money(n) { return "$" + n.toFixed(2); }

  function renderProducts() {
    productGrid.textContent = "";
    var visible = 0;
    PRODUCTS.forEach(function (p) {
      if (!productMatches(p)) return;
      visible++;
      var card = document.createElement("article");
      card.className = "product-card";

      var media = document.createElement("div");
      media.className = "product-media " + p.media;

      var tags = document.createElement("div");
      tags.className = "product-tags";
      if (p.tags.indexOf("sale") !== -1) {
        var s = document.createElement("span");
        s.className = "tag tag-sale";
        s.textContent = "Sale";
        tags.appendChild(s);
      }
      if (p.tags.indexOf("new") !== -1) {
        var n = document.createElement("span");
        n.className = "tag tag-new";
        n.textContent = "New";
        tags.appendChild(n);
      }
      if (tags.children.length) media.appendChild(tags);

      var wish = document.createElement("button");
      wish.className = "wish-btn" + (wishlist.indexOf(p.id) !== -1 ? " is-wished" : "");
      wish.setAttribute("aria-label", "Add " + p.name + " to wishlist");
      wish.setAttribute("aria-pressed", String(wishlist.indexOf(p.id) !== -1));
      wish.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20 4.8 12.8a4.8 4.8 0 0 1 6.8-6.8l.4.4.4-.4a4.8 4.8 0 0 1 6.8 6.8L12 20Z"/></svg>';
      wish.addEventListener("click", function () { toggleWish(p.id); });
      media.appendChild(wish);

      var info = document.createElement("div");
      info.className = "product-info";

      var cat = document.createElement("p");
      cat.className = "product-cat";
      cat.textContent = p.category === "men" ? "Menswear" : "Womenswear";

      var name = document.createElement("h3");
      name.className = "product-name";
      name.textContent = p.name;

      var price = document.createElement("p");
      price.className = "product-price";
      var now = document.createElement("span");
      now.className = "price-now";
      now.textContent = money(p.price);
      price.appendChild(now);
      if (p.oldPrice) {
        var old = document.createElement("span");
        old.className = "price-old";
        old.textContent = money(p.oldPrice);
        price.appendChild(old);
      }

      var add = document.createElement("button");
      add.className = "add-btn";
      add.textContent = "Add to bag";
      add.addEventListener("click", function () { addToCart(p.id); });

      info.appendChild(cat);
      info.appendChild(name);
      info.appendChild(price);
      info.appendChild(add);

      card.appendChild(media);
      card.appendChild(info);
      productGrid.appendChild(card);
    });
    emptyMsg.hidden = visible !== 0;
  }

  /* ---------- Wishlist ---------- */
  function toggleWish(id) {
    var i = wishlist.indexOf(id);
    if (i === -1) { wishlist.push(id); showToast("Added to wishlist."); }
    else { wishlist.splice(i, 1); showToast("Removed from wishlist."); }
    save(WISH_KEY, wishlist);
    updateBadges();
    renderProducts();
    if (drawer.classList.contains("is-open") && drawerTitle.textContent === "Wishlist") renderDrawer("wishlist");
  }

  /* ---------- Cart ---------- */
  function addToCart(id) {
    var line = cart.find(function (l) { return l.id === id; });
    if (line) line.qty++;
    else cart.push({ id: id, qty: 1 });
    save(CART_KEY, cart);
    updateBadges();
    showToast("Added to your bag.");
  }

  function changeQty(id, delta) {
    var line = cart.find(function (l) { return l.id === id; });
    if (!line) return;
    line.qty += delta;
    if (line.qty <= 0) cart = cart.filter(function (l) { return l.id !== id; });
    save(CART_KEY, cart);
    updateBadges();
    renderDrawer("cart");
  }

  function removeFromCart(id) {
    cart = cart.filter(function (l) { return l.id !== id; });
    save(CART_KEY, cart);
    updateBadges();
    renderDrawer("cart");
  }

  function cartItemsTotal() {
    return cart.reduce(function (sum, l) {
      var p = PRODUCTS.find(function (x) { return x.id === l.id; });
      return sum + (p ? p.price * l.qty : 0);
    }, 0);
  }

  function updateBadges() {
    var items = cart.reduce(function (n, l) { return n + l.qty; }, 0);
    cartCount.textContent = String(items);
    cartCount.hidden = items === 0;
    wishCount.textContent = String(wishlist.length);
    wishCount.hidden = wishlist.length === 0;
  }

  /* ---------- Drawer (cart + wishlist views) ---------- */
  function openDrawer(view) {
    renderDrawer(view);
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    drawerOverlay.hidden = false;
    document.getElementById("drawerClose").focus();
  }
  function closeDrawer() {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    drawerOverlay.hidden = true;
  }

  function renderDrawer(view) {
    drawerBody.textContent = "";
    drawerTitle.textContent = view === "wishlist" ? "Wishlist" : "Shopping bag";
    var entries = view === "wishlist"
      ? wishlist.map(function (id) { return PRODUCTS.find(function (p) { return p.id === id; }); }).filter(Boolean)
      : cart.map(function (l) {
          var p = PRODUCTS.find(function (x) { return x.id === l.id; });
          return p ? { p: p, qty: l.qty } : null;
        }).filter(Boolean);

    if (!entries.length) {
      var empty = document.createElement("p");
      empty.className = "drawer-empty";
      empty.textContent = view === "wishlist"
        ? "Your wishlist is empty. Tap the heart on any piece to save it."
        : "Your bag is empty. Discover the collection below.";
      drawerBody.appendChild(empty);
      drawerFoot.hidden = true;
      return;
    }

    entries.forEach(function (entry) {
      var p = entry.p || entry;
      var qty = entry.qty || 1;
      var row = document.createElement("div");
      row.className = "cart-item";

      var thumb = document.createElement("div");
      thumb.className = "cart-thumb " + p.media;
      row.appendChild(thumb);

      var mid = document.createElement("div");
      var h = document.createElement("h3");
      h.textContent = p.name;
      mid.appendChild(h);
      var pr = document.createElement("p");
      pr.className = "cart-price";
      pr.textContent = money(p.price) + (view === "cart" ? " · Qty " + qty : "");
      mid.appendChild(pr);

      if (view === "cart") {
        var qtyRow = document.createElement("div");
        qtyRow.className = "qty-row";
        var minus = document.createElement("button");
        minus.className = "qty-btn";
        minus.textContent = "−";
        minus.setAttribute("aria-label", "Decrease quantity of " + p.name);
        minus.addEventListener("click", function () { changeQty(p.id, -1); });
        var plus = document.createElement("button");
        plus.className = "qty-btn";
        plus.textContent = "+";
        plus.setAttribute("aria-label", "Increase quantity of " + p.name);
        plus.addEventListener("click", function () { changeQty(p.id, 1); });
        qtyRow.appendChild(minus);
        qtyRow.appendChild(plus);
        var remove = document.createElement("button");
        remove.className = "remove-btn";
        remove.textContent = "Remove";
        remove.addEventListener("click", function () { removeFromCart(p.id); });
        qtyRow.appendChild(remove);
        mid.appendChild(qtyRow);
      } else {
        var move = document.createElement("button");
        move.className = "remove-btn";
        move.textContent = "Add to bag";
        move.addEventListener("click", function () { addToCart(p.id); });
        mid.appendChild(move);
      }
      row.appendChild(mid);

      if (view === "cart") {
        var lineTotal = document.createElement("p");
        lineTotal.className = "cart-price";
        lineTotal.textContent = money(p.price * qty);
        row.appendChild(lineTotal);
      }
      drawerBody.appendChild(row);
    });

    if (view === "cart") {
      drawerFoot.hidden = false;
      cartTotal.textContent = money(cartItemsTotal());
    } else {
      drawerFoot.hidden = true;
    }
  }

  document.getElementById("cartBtn").addEventListener("click", function () { openDrawer("cart"); });
  document.getElementById("wishlistBtn").addEventListener("click", function () { openDrawer("wishlist"); });
  document.getElementById("drawerClose").addEventListener("click", closeDrawer);
  drawerOverlay.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) closeDrawer();
  });

  document.getElementById("checkoutBtn").addEventListener("click", function () {
    if (!cart.length) return;
    cart = [];
    save(CART_KEY, cart);
    updateBadges();
    renderDrawer("cart");
    showToast("Thank you! This is a demo — no payment was taken.");
  });

  /* ---------- Filters ---------- */
  var filterBtns = document.querySelectorAll(".filter-btn");
  function setFilter(filter) {
    activeFilter = filter;
    filterBtns.forEach(function (b) {
      var active = b.getAttribute("data-filter") === filter;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    renderProducts();
  }
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () { setFilter(btn.getAttribute("data-filter")); });
  });

  // Nav links, category tiles and footer links can carry a filter.
  document.querySelectorAll("[data-filter-link]").forEach(function (link) {
    link.addEventListener("click", function () {
      setFilter(link.getAttribute("data-filter-link"));
    });
  });

  /* ---------- Search ---------- */
  var searchToggle = document.getElementById("searchToggle");
  var searchBar = document.getElementById("searchBar");
  var searchInput = document.getElementById("searchInput");

  searchToggle.addEventListener("click", function () {
    var open = searchBar.hidden;
    searchBar.hidden = !open;
    searchToggle.setAttribute("aria-expanded", String(open));
    if (open) searchInput.focus();
  });
  document.getElementById("searchClose").addEventListener("click", function () {
    searchBar.hidden = true;
    searchToggle.setAttribute("aria-expanded", "false");
  });
  searchInput.addEventListener("input", function () {
    searchQuery = searchInput.value.trim().toLowerCase();
    renderProducts();
  });

  /* ---------- Mobile nav ---------- */
  var navToggle = document.getElementById("navToggle");
  var mainNav = document.getElementById("mainNav");
  navToggle.addEventListener("click", function () {
    var open = mainNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  mainNav.addEventListener("click", function (e) {
    if (e.target.closest("a")) {
      mainNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------- Newsletter (demo) ---------- */
  var newsForm = document.getElementById("newsletterForm");
  var newsMsg = document.getElementById("newsMsg");
  newsForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var value = document.getElementById("newsEmail").value.trim();
    newsMsg.classList.remove("is-success", "is-error");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      newsMsg.textContent = "Please enter a valid email address.";
      newsMsg.classList.add("is-error");
      return;
    }
    newsMsg.textContent = "Welcome to LUXORA. (Demo only — nothing was sent.)";
    newsMsg.classList.add("is-success");
    newsForm.reset();
  });

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Init ---------- */
  updateBadges();
  renderProducts();
})();