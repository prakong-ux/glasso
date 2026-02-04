// Check Admin Authentication
const user = JSON.parse(localStorage.getItem("currentUser"));
if (!user || user.role !== "admin") {
    alert("เฉพาะแอดมินเท่านั้น");
    location.href = "index.html";
}

let products = JSON.parse(localStorage.getItem('products')) || [];

function renderProducts() {
    const tbody = document.getElementById('productTableBody');
    tbody.innerHTML = products.map((p, index) => `
        <tr>
            <td><img src="${p.img}" class="product-img-thumb" alt="${p.name}"></td>
            <td>${p.name}</td>
            <td>฿${parseInt(p.price).toLocaleString()}</td>
            <td>${p.cat.toUpperCase()}</td>
            <td>
                <button onclick="editProduct(${index})"><i class="fas fa-edit"></i> แก้ไข</button>
                <button onclick="deleteProduct(${index})" style="color:red; margin-left:10px;"><i class="fas fa-trash"></i> ลบ</button>
            </td>
        </tr>
    `).join('');
}

function openModal(index = null) {
    const modal = document.getElementById('productModal');
    const title = document.getElementById('modalTitle');
    const form = document.getElementById('productForm');

    modal.classList.add('active');

    if (index !== null) {
        // Edit Mode
        const p = products[index];
        title.innerText = "แก้ไขสินค้า";
        document.getElementById('productId').value = index; // Use index as ID for simplicity in array
        document.getElementById('pName').value = p.name;
        document.getElementById('pPrice').value = p.price;
        document.getElementById('pCat').value = p.cat;
        document.getElementById('pImg').value = p.img;
        document.getElementById('pDesc').value = p.desc;
    } else {
        // Add Mode
        title.innerText = "เพิ่มสินค้าใหม่";
        form.reset();
        document.getElementById('productId').value = "";
    }
}

function closeModal() {
    document.getElementById('productModal').classList.remove('active');
}

// Handle Form Submit
document.getElementById('productForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const idIndex = document.getElementById('productId').value;
    const name = document.getElementById('pName').value;
    const price = Number(document.getElementById('pPrice').value);
    const cat = document.getElementById('pCat').value;
    const img = document.getElementById('pImg').value || 'https://via.placeholder.com/150';
    const desc = document.getElementById('pDesc').value;

    if (idIndex !== "") {
        // Edit
        products[idIndex] = { ...products[idIndex], name, price, cat, img, desc };
    } else {
        // Add
        const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
        products.push({ id: newId, name, price, cat, img, desc });
    }

    localStorage.setItem('products', JSON.stringify(products));
    renderProducts();
    closeModal();
    alert("บันทึกข้อมูลเรียบร้อย!");
});

function editProduct(index) {
    openModal(index);
}

function deleteProduct(index) {
    if (confirm("คุณต้องการลบสินค้านี้ใช่หรือไม่?")) {
        products.splice(index, 1);
        localStorage.setItem('products', JSON.stringify(products));
        renderProducts();
    }
}

// Initial Render
renderProducts();
