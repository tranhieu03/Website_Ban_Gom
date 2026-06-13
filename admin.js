const STORAGE_KEYS = {
  categories: "ceramia.v2.categories",
  products: "ceramia.v2.products",
  orders: "ceramia.v2.orders",
};

const defaultCategories = [
  { id: "table", name: "Bàn ăn", description: "Bát, tô, đĩa dùng hằng ngày trong gia đình." },
  { id: "tea", name: "Trà đạo", description: "Ấm, chén và bộ trà cho bàn trà 2-4 người." },
  { id: "decor", name: "Trang trí", description: "Bình, lọ và vật phẩm đặt kệ theo mẻ nhỏ." },
  { id: "gift", name: "Quà tặng", description: "Sản phẩm đóng hộp, có thể kèm thiệp viết tay." },
];

const defaultProducts = [
  {
    id: "bowls",
    categoryId: "table",
    category: "Bàn ăn",
    name: "Bộ bát cơm men rạn",
    price: "480.000 đ",
    image: "assets/product-bowls.png",
    images: ["assets/product-bowls.png", "assets/newsletter-bowl.png", "assets/product-plate.png"],
    description:
      "Bộ 3 bát cơm men rạn dành cho bữa ăn hằng ngày. Thành bát vừa tay, lớp men ngà có đường rạn vàng thủ công và được kiểm tra kỹ trước khi đóng gói.",
    specs: [
      { label: "Chất liệu", value: "Đất sét lọc mịn, men rạn" },
      { label: "Bộ gồm", value: "3 bát đường kính 12.5-13 cm" },
      { label: "Sử dụng", value: "Cơm, canh nhỏ, món tráng miệng" },
      { label: "Đóng gói", value: "Hộp giấy kraft, chèn chống sốc" },
    ],
    status: "active",
  },
  {
    id: "vase",
    categoryId: "decor",
    category: "Trang trí",
    name: "Bình hoa men tro",
    price: "720.000 đ",
    image: "assets/product-vase.png",
    images: ["assets/product-vase.png", "assets/story-wheel.png", "assets/product-plate.png"],
    description:
      "Bình hoa dáng tròn cổ nhỏ, hợp cắm một nhánh khô, sen đá hoặc đặt độc lập trên kệ. Màu men tro xám nâu biến thiên nhẹ theo từng mẻ nung.",
    specs: [
      { label: "Chất liệu", value: "Đất sét thô, men tro" },
      { label: "Kích thước", value: "Cao khoảng 18 cm" },
      { label: "Hoàn thiện", value: "Bề mặt lì nhẹ, đáy mài phẳng" },
      { label: "Phù hợp", value: "Bàn console, kệ sách, bàn trà" },
    ],
    status: "active",
  },
  {
    id: "plate",
    categoryId: "gift",
    category: "Quà tặng",
    name: "Đĩa sen kintsugi",
    price: "560.000 đ",
    image: "assets/product-plate.png",
    images: ["assets/product-plate.png", "assets/product-bowls.png", "assets/product-vase.png"],
    description:
      "Đĩa dáng lá sen với mép uốn tự nhiên, điểm vệt vàng lấy cảm hứng từ kintsugi. Dùng bày bánh, trái cây khô hoặc làm quà tặng nhỏ.",
    specs: [
      { label: "Chất liệu", value: "Men xám rạn, điểm vàng" },
      { label: "Kích thước", value: "Đường kính khoảng 21 cm" },
      { label: "Sử dụng", value: "Bày bánh, trái cây khô, vật phẩm nhỏ" },
      { label: "Quà tặng", value: "Có thể kèm thiệp viết tay" },
    ],
    status: "active",
  },
  {
    id: "teapot",
    categoryId: "tea",
    category: "Trà đạo",
    name: "Ấm trà men nâu Bát Tràng",
    price: "790.000 đ",
    image: "assets/product-teapot.png",
    images: ["assets/product-teapot.png", "assets/category-teapot.png", "assets/story-wheel.png", "assets/product-bowls.png"],
    description:
      "Ấm trà thân tròn thấp, vòi rót ngắn và nắp ôm nhẹ. Dáng ấm phù hợp bàn trà 2-4 người, lớp men nâu tro có sắc độ thay đổi theo ánh sáng.",
    specs: [
      { label: "Chất liệu", value: "Đất sét lọc mịn, men nâu tro" },
      { label: "Dung tích", value: "Khoảng 420 ml" },
      { label: "Kích thước", value: "17 x 11 x 10 cm" },
      { label: "Hoàn thiện", value: "Men an toàn thực phẩm, lọc rót trước khi giao" },
    ],
    status: "active",
  },
  {
    id: "tea-set",
    categoryId: "tea",
    category: "Trà đạo",
    name: "Bộ trà đá mộc 3 món",
    price: "1.350.000 đ",
    image: "assets/category-teapot.png",
    images: ["assets/category-teapot.png", "assets/product-teapot.png", "assets/story-wheel.png"],
    description:
      "Bộ trà gồm ấm nhỏ và hai chén thấp, phối sắc men xám đá cho những buổi trà chậm. Phù hợp làm quà tân gia hoặc quà đối tác.",
    specs: [
      { label: "Bộ gồm", value: "1 ấm, 2 chén, 1 khay nhỏ" },
      { label: "Dung tích", value: "380 ml" },
      { label: "Tông men", value: "Xám đá, nâu khói" },
      { label: "Đóng gói", value: "Hộp quà kraft, chèn chống vỡ" },
    ],
    status: "active",
  },
  {
    id: "bowl",
    categoryId: "table",
    category: "Bàn ăn",
    name: "Tô ramen men vàng",
    price: "640.000 đ",
    image: "assets/newsletter-bowl.png",
    images: ["assets/newsletter-bowl.png", "assets/product-bowls.png", "assets/product-plate.png"],
    description:
      "Tô sâu lòng dùng cho ramen, bún, salad hoặc món nước vừa. Vệt men vàng chảy quanh thành tô tạo điểm nhấn nhưng vẫn dễ phối với bát đĩa khác.",
    specs: [
      { label: "Chất liệu", value: "Men sáng, vệt vàng thủ công" },
      { label: "Kích thước", value: "Đường kính khoảng 18 cm" },
      { label: "Dung tích", value: "Phù hợp khẩu phần 1 người" },
      { label: "Bảo quản", value: "Rửa tay, tránh sốc nhiệt trực tiếp" },
    ],
    status: "active",
  },
];

const defaultOrders = [
  {
    id: "order-1001",
    customer: "Nguyễn Minh Anh",
    phone: "0901 236 879",
    productId: "teapot",
    productName: "Ấm trà men nâu Bát Tràng",
    total: "790.000 đ",
    status: "new",
    note: "Gói quà giấy nâu, giao cuối tuần.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "order-1002",
    customer: "Trần Hoàng Nam",
    phone: "098 765 4321",
    productId: "tea-set",
    productName: "Bộ trà đá mộc 3 món",
    total: "1.350.000 đ",
    status: "confirmed",
    note: "Nhận tại xưởng.",
    createdAt: new Date().toISOString(),
  },
];

const els = {
  stats: {
    products: document.querySelector("#stat-products"),
    categories: document.querySelector("#stat-categories"),
    orders: document.querySelector("#stat-orders"),
    revenue: document.querySelector("#stat-revenue"),
  },
  productForm: document.querySelector("#product-form"),
  productId: document.querySelector("#product-id"),
  productName: document.querySelector("#product-name"),
  productCategory: document.querySelector("#product-category"),
  productPrice: document.querySelector("#product-price"),
  productStatus: document.querySelector("#product-status"),
  productImage: document.querySelector("#product-image"),
  productFiles: document.querySelector("#product-files"),
  productImages: document.querySelector("#product-images"),
  productDescription: document.querySelector("#product-description"),
  productSpecs: document.querySelector("#product-specs"),
  productList: document.querySelector("#product-list"),
  productSearch: document.querySelector("#product-search"),
  productFilter: document.querySelector("#product-filter"),
  clearProductForm: document.querySelector("#clear-product-form"),
  deleteProduct: document.querySelector("#delete-product"),
  categoryForm: document.querySelector("#category-form"),
  categoryEditId: document.querySelector("#category-edit-id"),
  categoryName: document.querySelector("#category-name"),
  categoryId: document.querySelector("#category-id"),
  categoryDescription: document.querySelector("#category-description"),
  categoryList: document.querySelector("#category-list"),
  clearCategoryForm: document.querySelector("#clear-category-form"),
  orderForm: document.querySelector("#order-form"),
  orderCustomer: document.querySelector("#order-customer"),
  orderPhone: document.querySelector("#order-phone"),
  orderProduct: document.querySelector("#order-product"),
  orderTotal: document.querySelector("#order-total"),
  orderStatus: document.querySelector("#order-status"),
  orderNote: document.querySelector("#order-note"),
  orderList: document.querySelector("#order-list"),
  orderSearch: document.querySelector("#order-search"),
  orderFilter: document.querySelector("#order-filter"),
  exportData: document.querySelector("#export-data"),
  importData: document.querySelector("#import-data"),
  resetData: document.querySelector("#reset-data"),
  exportOutput: document.querySelector("#export-output"),
  toast: document.querySelector("#toast"),
};

let state = {
  categories: readArray(STORAGE_KEYS.categories, defaultCategories),
  products: readArray(STORAGE_KEYS.products, defaultProducts),
  orders: readArray(STORAGE_KEYS.orders, defaultOrders),
};

let uploadedImages = [];
let toastTimer = null;

function readArray(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "null");
    return Array.isArray(value) ? value : structuredClone(fallback);
  } catch (error) {
    return structuredClone(fallback);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEYS.categories, JSON.stringify(state.categories));
  localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(state.products));
  localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(state.orders));
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function slugify(value) {
  return String(value || "item")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48) || `item-${Date.now()}`;
}

function uniqueId(base, collection, currentId = "") {
  let id = slugify(base);
  let index = 2;
  while (collection.some((item) => item.id === id && item.id !== currentId)) {
    id = `${slugify(base)}-${index}`;
    index += 1;
  }
  return id;
}

function categoryName(categoryId) {
  return state.categories.find((category) => category.id === categoryId)?.name || "Chưa phân loại";
}

function priceNumber(value) {
  return Number(String(value || "").replace(/[^\d]/g, "")) || 0;
}

function formatDate(value) {
  return new Intl.DateTimeFormat("vi-VN", { dateStyle: "short", timeStyle: "short" }).format(new Date(value));
}

function statusLabel(status) {
  return {
    new: "Mới",
    confirmed: "Đã xác nhận",
    shipping: "Đang giao",
    done: "Hoàn tất",
    cancelled: "Đã hủy",
  }[status] || status;
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  els.toast.textContent = message;
  els.toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => els.toast.classList.remove("is-visible"), 2400);
}

function parseSpecs(value) {
  return String(value || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const separatorIndex = line.indexOf(":");
      if (separatorIndex === -1) return { label: "Thông tin", value: line };
      return {
        label: line.slice(0, separatorIndex).trim(),
        value: line.slice(separatorIndex + 1).trim(),
      };
    });
}

function specsToText(specs) {
  return (specs || []).map((spec) => `${spec.label}: ${spec.value}`).join("\n");
}

function splitLines(value) {
  return String(value || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function renderStats() {
  els.stats.products.textContent = state.products.length;
  els.stats.categories.textContent = state.categories.length;
  els.stats.orders.textContent = state.orders.length;
  const revenue = state.orders
    .filter((order) => order.status !== "cancelled")
    .reduce((sum, order) => sum + priceNumber(order.total), 0);
  els.stats.revenue.textContent = `${new Intl.NumberFormat("vi-VN").format(revenue)} đ`;
}

function renderSelects() {
  els.productCategory.innerHTML = state.categories
    .map((category) => `<option value="${escapeHtml(category.id)}">${escapeHtml(category.name)}</option>`)
    .join("");

  els.productFilter.innerHTML = [
    '<option value="all">Tất cả danh mục</option>',
    ...state.categories.map((category) => `<option value="${escapeHtml(category.id)}">${escapeHtml(category.name)}</option>`),
  ].join("");

  els.orderProduct.innerHTML = state.products
    .map((product) => `<option value="${escapeHtml(product.id)}">${escapeHtml(product.name)}</option>`)
    .join("");
}

function renderProducts() {
  const query = els.productSearch.value.trim().toLowerCase();
  const filter = els.productFilter.value || "all";
  const products = state.products.filter((product) => {
    const matchQuery = [product.name, product.price, categoryName(product.categoryId)]
      .join(" ")
      .toLowerCase()
      .includes(query);
    const matchFilter = filter === "all" || product.categoryId === filter;
    return matchQuery && matchFilter;
  });

  els.productList.innerHTML = products
    .map((product) => {
      const image = product.image || product.images?.[0] || "assets/product-teapot.png";
      return `
        <article class="product-row">
          <img src="${escapeHtml(image)}" alt="${escapeHtml(product.name)}" />
          <div class="row-copy">
            <span>${escapeHtml(categoryName(product.categoryId))} · ${product.status === "hidden" ? "Đang ẩn" : "Đang hiển thị"}</span>
            <strong>${escapeHtml(product.name)}</strong>
            <small>${escapeHtml(product.price)}</small>
            <p>${escapeHtml(product.description || "").slice(0, 130)}</p>
            <div class="row-actions">
              <button class="mini-button" type="button" data-edit-product="${escapeHtml(product.id)}">Sửa</button>
              <a class="mini-button" href="index.html?product=${encodeURIComponent(product.id)}" target="_blank">Xem</a>
              <button class="mini-button" type="button" data-remove-product="${escapeHtml(product.id)}">Xóa</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderCategories() {
  els.categoryList.innerHTML = state.categories
    .map((category) => {
      const count = state.products.filter((product) => product.categoryId === category.id).length;
      return `
        <article class="category-row">
          <div>
            <span class="badge gold">${escapeHtml(category.id)}</span>
            <strong>${escapeHtml(category.name)}</strong>
            <p>${escapeHtml(category.description || "Chưa có mô tả.")}</p>
          </div>
          <div class="category-meta">
            <span>${count} sản phẩm</span>
          </div>
          <div class="row-actions">
            <button class="mini-button" type="button" data-edit-category="${escapeHtml(category.id)}">Sửa</button>
            <button class="mini-button" type="button" data-remove-category="${escapeHtml(category.id)}">Xóa</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderOrders() {
  const query = els.orderSearch.value.trim().toLowerCase();
  const filter = els.orderFilter.value || "all";
  const orders = state.orders.filter((order) => {
    const matchQuery = [order.customer, order.phone, order.productName, order.total, order.note]
      .join(" ")
      .toLowerCase()
      .includes(query);
    const matchFilter = filter === "all" || order.status === filter;
    return matchQuery && matchFilter;
  });

  els.orderList.innerHTML = orders
    .map(
      (order) => `
        <article class="order-row">
          <div class="order-meta">
            <span class="badge gold">${escapeHtml(statusLabel(order.status))}</span>
            <span>${escapeHtml(formatDate(order.createdAt))}</span>
            <span>${escapeHtml(order.id)}</span>
          </div>
          <div>
            <strong>${escapeHtml(order.customer)} · ${escapeHtml(order.total)}</strong>
            <p>${escapeHtml(order.productName)} · ${escapeHtml(order.phone)}</p>
            <small>${escapeHtml(order.note || "Không có ghi chú.")}</small>
          </div>
          <div class="row-actions">
            <select class="order-status-control" data-order-status="${escapeHtml(order.id)}">
              ${["new", "confirmed", "shipping", "done", "cancelled"]
                .map(
                  (status) =>
                    `<option value="${status}" ${status === order.status ? "selected" : ""}>${statusLabel(status)}</option>`
                )
                .join("")}
            </select>
            <button class="mini-button" type="button" data-remove-order="${escapeHtml(order.id)}">Xóa</button>
          </div>
        </article>
      `
    )
    .join("");
}

function renderAll() {
  renderStats();
  renderSelects();
  renderProducts();
  renderCategories();
  renderOrders();
}

function resetProductForm() {
  els.productForm.reset();
  els.productId.value = "";
  uploadedImages = [];
  els.deleteProduct.disabled = true;
  if (state.categories[0]) els.productCategory.value = state.categories[0].id;
}

function fillProductForm(productId) {
  const product = state.products.find((item) => item.id === productId);
  if (!product) return;

  els.productId.value = product.id;
  els.productName.value = product.name;
  els.productCategory.value = product.categoryId;
  els.productPrice.value = product.price;
  els.productStatus.value = product.status || "active";
  els.productImage.value = product.image || "";
  els.productImages.value = (product.images || []).filter((image) => image !== product.image).join("\n");
  els.productDescription.value = product.description || "";
  els.productSpecs.value = specsToText(product.specs);
  uploadedImages = [];
  els.productFiles.value = "";
  els.deleteProduct.disabled = false;
  document.querySelector("#products").scrollIntoView({ behavior: "smooth", block: "start" });
}

function resetCategoryForm() {
  els.categoryForm.reset();
  els.categoryEditId.value = "";
  els.categoryId.disabled = false;
}

function fillCategoryForm(categoryId) {
  const category = state.categories.find((item) => item.id === categoryId);
  if (!category) return;
  els.categoryEditId.value = category.id;
  els.categoryName.value = category.name;
  els.categoryId.value = category.id;
  els.categoryId.disabled = true;
  els.categoryDescription.value = category.description || "";
  document.querySelector("#categories").scrollIntoView({ behavior: "smooth", block: "start" });
}

function readFiles(files) {
  return Promise.all(
    [...files].map(
      (file) =>
        new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        })
    )
  );
}

els.productFiles.addEventListener("change", async (event) => {
  uploadedImages = await readFiles(event.target.files);
  showToast(`Đã nạp ${uploadedImages.length} ảnh. Bấm "Lưu sản phẩm" để lưu.`);
});

els.productForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const editingId = els.productId.value;
  const id = editingId || uniqueId(els.productName.value, state.products);
  const categoryId = els.productCategory.value;
  const imageUrls = splitLines(els.productImages.value);
  const primaryImage = els.productImage.value.trim() || uploadedImages[0] || imageUrls[0] || "assets/product-teapot.png";
  const images = [...new Set([primaryImage, ...uploadedImages, ...imageUrls].filter(Boolean))];
  const product = {
    id,
    categoryId,
    category: categoryName(categoryId),
    name: els.productName.value.trim(),
    price: els.productPrice.value.trim(),
    image: primaryImage,
    images,
    alt: els.productName.value.trim(),
    description: els.productDescription.value.trim(),
    specs: parseSpecs(els.productSpecs.value),
    status: els.productStatus.value,
  };

  const index = state.products.findIndex((item) => item.id === editingId);
  if (index >= 0) state.products[index] = product;
  else state.products.unshift(product);

  saveState();
  resetProductForm();
  renderAll();
  showToast("Đã lưu sản phẩm. Landing page sẽ đọc dữ liệu mới.");
});

els.clearProductForm.addEventListener("click", resetProductForm);

els.deleteProduct.addEventListener("click", () => {
  const productId = els.productId.value;
  if (!productId) return;
  if (!window.confirm("Xóa sản phẩm này?")) return;
  state.products = state.products.filter((product) => product.id !== productId);
  saveState();
  resetProductForm();
  renderAll();
  showToast("Đã xóa sản phẩm.");
});

els.productList.addEventListener("click", (event) => {
  const editId = event.target.closest("[data-edit-product]")?.dataset.editProduct;
  const removeId = event.target.closest("[data-remove-product]")?.dataset.removeProduct;
  if (editId) fillProductForm(editId);
  if (removeId && window.confirm("Xóa sản phẩm này?")) {
    state.products = state.products.filter((product) => product.id !== removeId);
    saveState();
    renderAll();
    showToast("Đã xóa sản phẩm.");
  }
});

els.productSearch.addEventListener("input", renderProducts);
els.productFilter.addEventListener("change", renderProducts);

els.categoryName.addEventListener("input", () => {
  if (!els.categoryEditId.value) els.categoryId.value = slugify(els.categoryName.value);
});

els.categoryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const editingId = els.categoryEditId.value;
  const id = editingId || uniqueId(els.categoryId.value || els.categoryName.value, state.categories);
  const category = {
    id,
    name: els.categoryName.value.trim(),
    description: els.categoryDescription.value.trim(),
  };
  const index = state.categories.findIndex((item) => item.id === editingId);
  if (index >= 0) state.categories[index] = category;
  else state.categories.push(category);

  saveState();
  resetCategoryForm();
  renderAll();
  showToast("Đã lưu danh mục.");
});

els.clearCategoryForm.addEventListener("click", resetCategoryForm);

els.categoryList.addEventListener("click", (event) => {
  const editId = event.target.closest("[data-edit-category]")?.dataset.editCategory;
  const removeId = event.target.closest("[data-remove-category]")?.dataset.removeCategory;
  if (editId) fillCategoryForm(editId);
  if (removeId) {
    const isUsed = state.products.some((product) => product.categoryId === removeId);
    if (isUsed) {
      showToast("Không thể xóa danh mục đang có sản phẩm.");
      return;
    }
    if (!window.confirm("Xóa danh mục này?")) return;
    state.categories = state.categories.filter((category) => category.id !== removeId);
    saveState();
    renderAll();
    showToast("Đã xóa danh mục.");
  }
});

els.orderProduct.addEventListener("change", () => {
  const product = state.products.find((item) => item.id === els.orderProduct.value);
  if (product) els.orderTotal.value = product.price;
});

els.orderForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const product = state.products.find((item) => item.id === els.orderProduct.value);
  const order = {
    id: `order-${Date.now()}`,
    customer: els.orderCustomer.value.trim(),
    phone: els.orderPhone.value.trim(),
    productId: product?.id || "",
    productName: product?.name || "Sản phẩm tùy chỉnh",
    total: els.orderTotal.value.trim(),
    status: els.orderStatus.value,
    note: els.orderNote.value.trim(),
    createdAt: new Date().toISOString(),
  };
  state.orders.unshift(order);
  saveState();
  els.orderForm.reset();
  renderAll();
  showToast("Đã tạo đơn hàng.");
});

els.orderList.addEventListener("change", (event) => {
  const orderId = event.target.dataset.orderStatus;
  if (!orderId) return;
  const order = state.orders.find((item) => item.id === orderId);
  if (!order) return;
  order.status = event.target.value;
  saveState();
  renderAll();
  showToast("Đã cập nhật trạng thái đơn hàng.");
});

els.orderList.addEventListener("click", (event) => {
  const removeId = event.target.closest("[data-remove-order]")?.dataset.removeOrder;
  if (!removeId) return;
  if (!window.confirm("Xóa đơn hàng này?")) return;
  state.orders = state.orders.filter((order) => order.id !== removeId);
  saveState();
  renderAll();
  showToast("Đã xóa đơn hàng.");
});

els.orderSearch.addEventListener("input", renderOrders);
els.orderFilter.addEventListener("change", renderOrders);

els.exportData.addEventListener("click", async () => {
  const payload = JSON.stringify(state, null, 2);
  els.exportOutput.value = payload;
  try {
    await navigator.clipboard.writeText(payload);
    showToast("Đã xuất và copy JSON vào clipboard.");
  } catch (error) {
    showToast("Đã xuất JSON. Có thể copy trong ô bên dưới.");
  }
});

els.importData.addEventListener("change", async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  try {
    const payload = JSON.parse(await file.text());
    if (!Array.isArray(payload.categories) || !Array.isArray(payload.products) || !Array.isArray(payload.orders)) {
      throw new Error("Invalid data");
    }
    state = {
      categories: payload.categories,
      products: payload.products,
      orders: payload.orders,
    };
    saveState();
    renderAll();
    showToast("Đã nhập dữ liệu JSON.");
  } catch (error) {
    showToast("File JSON không đúng định dạng.");
  } finally {
    event.target.value = "";
  }
});

els.resetData.addEventListener("click", () => {
  if (!window.confirm("Khôi phục dữ liệu mẫu và ghi đè dữ liệu hiện tại?")) return;
  state = {
    categories: structuredClone(defaultCategories),
    products: structuredClone(defaultProducts),
    orders: structuredClone(defaultOrders),
  };
  saveState();
  resetProductForm();
  resetCategoryForm();
  renderAll();
  showToast("Đã khôi phục dữ liệu mẫu.");
});

saveState();
renderAll();
resetProductForm();
resetCategoryForm();
if (state.products[0]) els.orderTotal.value = state.products[0].price;
