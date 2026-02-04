// 1. ข้อมูลสินค้าและตัวแปรเริ่มต้น
let products = JSON.parse(localStorage.getItem('products'));

if (!products || products.length === 0) {
    products = [
        { id: 1, name: 'Amber Classic', price: 350, cat: 'mug', img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500', desc: 'แก้วมัคสีอำพันสไตล์วินเทจ' },
        { id: 2, name: 'Deep Sea Tumbler', price: 420, cat: 'tumbler', img: 'https://kneenandco.com/wp-content/uploads/2015/03/planet_earth_dunkelblau_gravur_tiefsee_-_becher_102_mm_i-727x1024.jpg', desc: 'แก้วน้ำเก็บความเย็นสีน้ำเงินเข้ม' },
        { id: 3, name: 'Minimalist Wine', price: 590, cat: 'wine', img: 'https://images.unsplash.com/photo-1517142089942-ba376ce32a2e?w=500', desc: 'แก้วไวน์ดีไซน์เรียบหรู' },
        { id: 4, name: 'Nordic Mug', price: 290, cat: 'mug', img: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=500', desc: 'แก้วมัคสไตล์สแกนดิเนเวีย' },
        { id: 5, name: 'Erlenmayer flask', price: 600, cat: 'tumbler', img: 'https://snp-scientific.com/wp-content/uploads/2021/04/2.Erlen-flask-417119500.jpg', desc: 'ขวดรูปชมพู่' },
        { id: 6, name: 'แก้วน้ำทรงเตี้ย', price: 50, cat: 'wine', img: 'https://vr-plastic.com/picture/products/glass/203sweet.jpg', desc: 'แก้วงานกีฬาสี' },
        { id: 7, name: 'เบสิโค แก้วพลาสติกใส ', price: 600, cat: 'wine', img: 'https://st.bigc-cs.com/cdn-cgi/image/format=webp,quality=90/public/media/catalog/product/07/88/8851590106007/8851590106007_1-20240319174110-.jpg', desc: 'แก้วโง้ๆ' },
        { id: 8, name: 'Easy & Perfect', price: 1000, cat: 'mug', img: 'https://media.allonline.7eleven.co.th/pdmain/653411-00-glass-easy-and-perfect.jpg', desc: 'เยติ' },
        { id: 9, name: 'แก้วใสสองชั้นทรงสูง', price: 400, cat: 'tumbler', img: 'https://inwfile.com/s-ce/l71ob8.jpg', desc: 'โยเย' },
        { id: 10, name: 'แก้วเป็ก', price: 100, cat: 'wine', img: 'https://snp-scientific.com/wp-content/uploads/2021/04/2.Erlen-flask-https://inwfile.com/s-cu/p93bcf.jpg17119500.jpg', desc: '40' },
        { id: 11, name: 'แก้วมัค', price: 500, cat: 'wine', img: 'https://image.makewebeasy.net/makeweb/m_1920x0/4xdjco0hE/attachfile/_MG_9133.jpg', desc: 'คิดไม่ออกละ' },
        { id: 12, name: 'แก้วมัคเซรามิค', price: 550, cat: 'mug', img: 'https://image.makewebcdn.com/makeweb/m_1920x0/oX8ERz2hu/product/201020.jpg', desc: 'คิดไม่ออกละ1' },
        { id: 13, name: 'แก้วพลาสติกร้อน', price: 100, cat: 'tumbler', img: 'https://snp-scientific.com/wp-content/uploads/2021/04/2.Erlen-flask-https://inwfile.com/s-cu/p93bcf.jpg17119500.jpg', desc: 'คิดไม่ออกละ2' },
        { id: 14, name: 'แก้วเหล็ก', price: 222, cat: 'mug', img: 'https://th.chinabarproducts.com/uploads/202236303/steel-mug-with-handle15574340485.jpg', desc: 'คิดไม่ออกละ3' },
        { id: 15, name: 'แก้วสังกะสี', price: 100, cat: 'wine', img: 'https://img.priceza.com/img2/314/0808/314-20240514210210-177140048617955017.jpg', desc: 'คิดไม่ออกละ4' },
    ];
    localStorage.setItem('products', JSON.stringify(products));
}

// Helper: ดึงข้อมูลจาก LocalStorageห
const getStorage = (key) => JSON.parse(localStorage.getItem(key));
const setStorage = (key, data) => localStorage.setItem(key, JSON.stringify(data));

// =====================
// 2. ระบบสินค้า (Product & Search)
// =====================


function searchProduct() {
    let input = document.getElementById('searchInput').value.toLowerCase();
    let cards = document.getElementsByClassName('product-card');
    for (let card of cards) {
        let title = card.querySelector('h3').innerText.toLowerCase();
        card.style.display = title.includes(input) ? "block" : "none";
    }
}

function viewProduct(name, price, img, desc) {
    setStorage('selectedProduct', { name, price, img, desc });
    window.location.href = 'product-detail.html';
}

// =====================
// 3. ระบบตะกร้าสินค้า (Cart)
// =====================
function updateCartCount() {
    const cart = getStorage('glassoCart') || [];
    const count = cart.reduce((total, item) => total + item.qty, 0);
    const badge = document.getElementById('cart-count');
    if (badge) badge.innerText = count;
}

function addToCart(name, price, img) {
    let cart = getStorage('glassoCart') || [];
    let found = cart.find(i => i.name === name);
    found ? found.qty++ : cart.push({ name, price, img, qty: 1 });
    
    setStorage('glassoCart', cart);
    updateCartCount();
    alert("เพิ่มสินค้าลงตะกร้าแล้ว!");
}

function removeItem(index) {
    let cart = getStorage('glassoCart') || [];
    if (confirm("ต้องการลบรายการนี้หรือไม่?")) {
        cart.splice(index, 1);
        setStorage('glassoCart', cart);
        location.reload(); // หรือเรียก renderCart() ถ้าอยู่ในหน้าตะกร้า
    }
}

// =====================
// 4. ระบบสั่งซื้อและชำระเงิน (Order & Payment)
// =====================
const payForm = document.getElementById("payForm");
if (payForm) {
    payForm.addEventListener("submit", function(e) {
        e.preventDefault();
        const user = getStorage("currentUser");
        const cart = getStorage("glassoCart") || [];
        const file = document.getElementById("slip").files[0];

        if (!user || cart.length === 0 || !file) return alert("ข้อมูลไม่ครบถ้วน");

        const reader = new FileReader();
        reader.onload = function() {
            const order = {
                orderId: "ORD-" + Date.now(),
                userId: user.id,
                customer: document.getElementById("fullname").value,
                phone: document.getElementById("phone").value,
                address: document.getElementById("address").value,
                items: cart,
                total: cart.reduce((s, i) => s + (i.price * i.qty), 0),
                slip: reader.result,
                status: "รอตรวจสอบ",
                date: new Date().toLocaleString()
            };
            let orders = getStorage("allOrders") || [];
            orders.push(order);
            setStorage("allOrders", orders);
            localStorage.removeItem("glassoCart");
            alert("สั่งซื้อสำเร็จ!");
            window.location.href = "shop.html";
        };
        reader.readAsDataURL(file);
    });
}

// =====================
// 5. ระบบสมาชิกและหน้าจัดการ (Auth & UI)
// =====================
window.onload = function() {
    if (document.getElementById('product-list')) filterByCategory('all');
    updateCartCount();
    checkAdminStatus();
};

function checkAdminStatus() {
    const user = getStorage('currentUser');
    const navRight = document.querySelector('.nav-right');
    if (user && user.role === 'admin' && navRight) {
        if (!document.getElementById('admin-link')) {
            const adminBtn = document.createElement('a');
            adminBtn.id = 'admin-link';
            adminBtn.href = 'admin.html';
            adminBtn.className = 'btn-logout-animate';
            adminBtn.style.background = '#f39c12';
            adminBtn.innerHTML = '⚙️ จัดการระบบ';
            navRight.prepend(adminBtn);
        }
    }
}

// --- 1. ระบบ Login & Admin Redirect ---
const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.onsubmit = function(e) {
        e.preventDefault();
        const email = document.getElementById("login-email").value;
        const pass = document.getElementById("login-password").value;
        
        const users = JSON.parse(localStorage.getItem("users")) || [];
        const found = users.find(u => u.email === email && u.password === pass);

        if (found) {
            localStorage.setItem("currentUser", JSON.stringify(found));
            // ไม่ว่าจะเป็น Admin หรือ User ให้ไปหน้า shop.html ทั้งคู่
            window.location.href = "shop.html";
        } else {
            alert("อีเมลหรือรหัสผ่านไม่ถูกต้อง");
        }
    };
}

// --- 2. ฟังก์ชันแสดงปุ่ม Admin ในหน้า Shop ---
function checkAdminAccess() {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    const navRight = document.querySelector(".nav-right");
    if (user && user.role === "admin" && navRight) {
        if (!document.getElementById("admin-nav-btn")) {
            const adminBtn = document.createElement("a");
            adminBtn.id = "admin-nav-btn";
            adminBtn.href = "admin.html";
            adminBtn.className = "btn-admin-animate";
            adminBtn.innerHTML = '<i class="fas fa-user-shield"></i> จัดการระบบ';
            navRight.prepend(adminBtn);
        }
    }
}
function loadMyOrders() {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    const allOrders = JSON.parse(localStorage.getItem("allOrders")) || [];
    const list = document.getElementById("myOrderList");

    if (!list) return;

    if (!user) {
        list.innerHTML = '<tr><td colspan="5">กรุณาเข้าสู่ระบบ</td></tr>';
        return;
    }

    // ✅ ใช้ user.id ตรงกับตอนสร้างออเดอร์
    const myOrders = allOrders.filter(o => o.userId === user.id);

    if (myOrders.length === 0) {
        list.innerHTML = '<tr><td colspan="5">คุณยังไม่มีรายการสั่งซื้อ</td></tr>';
        return;
    }

    list.innerHTML = myOrders.map(o => `
        <tr>
            <td>#${o.orderId.slice(-6)}</td>
            <td>${o.date}</td>
            <td>฿${o.total.toLocaleString()}</td>
            <td><span class="status-tag ${getStatusClass(o.status)}">${o.status}</span></td>
            <td>
                <button onclick="alert('สินค้า: ${o.items.map(i=>i.name).join(", ")}')">
                    ดูสินค้า
                </button>
            </td>
        </tr>
    `).join('');
}

function getStatusClass(status) {
    if (status.includes("รอ")) return "status-wait";
    if (status.includes("อนุมัติ") || status.includes("สำเร็จ")) return "status-success";
    return "status-danger";
}

// เรียกใช้งานฟังก์ชันเมื่อโหลดหน้า
window.addEventListener("load", () => {
    checkAdminAccess();
    if (document.getElementById("myOrderList")) loadMyOrders();
});
// 1. ระบบจัดการตะกร้าสินค้า
function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('active');
    document.getElementById('cart-overlay').classList.toggle('active');
    renderCart();
}

function addToCart(name, price, img) {
    let cart = JSON.parse(localStorage.getItem('glassoCart')) || [];
    let found = cart.find(i => i.name === name);
    
    if (found) { found.qty++; } 
    else { cart.push({ name, price, img, qty: 1 }); }
    
    localStorage.setItem('glassoCart', JSON.stringify(cart));
    updateCartCount();
    toggleCart(); // เปิดตะกร้าทันทีที่กดซื้อ
}

function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem('glassoCart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('glassoCart', JSON.stringify(cart));
    renderCart();
    updateCartCount();
}

function renderCart() {
    const cart = JSON.parse(localStorage.getItem('glassoCart')) || [];
    const body = document.getElementById('cart-body');
    const totalEl = document.getElementById('cart-total');
    
    if (cart.length === 0) {
        body.innerHTML = `<p style="text-align:center; color:#999; margin-top:40px;">ตะกร้าว่างเปล่า</p>`;
        totalEl.innerText = "฿0";
        return;
    }

    let total = 0;
    body.innerHTML = cart.map((item, i) => {
        total += item.price * item.qty;
        return `
            <div class="cart-item">
                <img src="${item.img}" alt="img">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>฿${item.price.toLocaleString()}</p>
                    <div class="cart-qty">จำนวน: ${item.qty} ชิ้น</div>
                </div>
                <button class="btn-remove" onclick="removeItem(${i})"><i class="fas fa-trash"></i></button>
            </div>`;
    }).join('');
    totalEl.innerText = `฿${total.toLocaleString()}`;
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('glassoCart')) || [];
    const count = cart.reduce((acc, curr) => acc + curr.qty, 0);
    const badge = document.getElementById('cart-count');
    if (badge) badge.innerText = count;
}

// 2. ระบบค้นหาและกรอง (ตัดส่วนที่ไม่จำเป็นออก)


// โหลดข้อมูลเริ่มต้น
window.onload = () => {
    updateCartCount();
    if(document.getElementById('product-list')) filterByCategory('all');
};
// ฟังก์ชันสำหรับส่งข้อมูลสินค้าไปยังหน้า product-detail.html
function goToDetail(id) {
    const product = products.find(p => p.id === id);
    if (product) {
        // เก็บข้อมูลสินค้าที่เลือกลง localStorage
        localStorage.setItem('selectedProduct', JSON.stringify(product));
        // เปลี่ยนหน้าไปยังรายละเอียดสินค้า
        window.location.href = 'product-detail.html';
    }
}

// แก้ไขฟังก์ชันแสดงรายการสินค้า (Render Products)
function filterByCategory(cat) {
    // ... (โค้ดส่วนการจัดการปุ่ม Active เดิมของคุณ) ...

    const list = document.getElementById('product-list');
    if (!list) return;

    const filtered = cat === 'all' ? products : products.filter(p => p.cat === cat);

    list.innerHTML = filtered.map(p => `
        <div class="product-card">
            <div class="img-container" onclick="goToDetail(${p.id})">
                <img src="${p.img}" alt="${p.name}">
            </div>
            <div class="product-info">
                <h3>${p.name}</h3>
                <p class="price">฿${p.price.toLocaleString()}</p>
                
                <div class="product-action-btns">
                    <button class="view-detail-btn" onclick="goToDetail(${p.id})">
                        ดูรายละเอียด
                    </button>
                    <button class="add-to-cart-btn-sm" onclick="addToCart('${p.name}', ${p.price}, '${p.img}')">
                        <i class="fas fa-cart-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}
function loadProfile(){
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if(!currentUser){
    alert("กรุณาเข้าสู่ระบบก่อน");
    window.location.href = "index.html";
    return;
  }

  document.getElementById("profileName").innerText = currentUser.name;
  document.getElementById("profileEmail").innerText = currentUser.email;
}

function logout(){
  localStorage.removeItem("currentUser");
}

loadProfile();

