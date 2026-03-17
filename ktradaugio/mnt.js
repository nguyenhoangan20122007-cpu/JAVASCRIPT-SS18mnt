let products = [];
let editIndex = -1;

let form = document.getElementById("productForm");
let codeInput = document.getElementById("code");
let nameInput = document.getElementById("name");
let priceInput = document.getElementById("price");
let tableBody = document.getElementById("productTable");

form.addEventListener("submit", function (e) {
    e.preventDefault();
    
    let price = priceInput.value.trim();
    let name = nameInput.value.trim();
    let code = codeInput.value.trim();
    
    

    if (code === "") {
        alert("Mã sản phẩm không được để trống!");
        return;
    }

    if (name === "") {
        alert("Tên sản phẩm không được để trống!");
        return;
    }

    if (name.length < 3) {
        alert("Tên phải ít nhất 3 ký tự!");
        return;
    }

    if (price === "" || isNaN(price) || price < 1000) {
        alert("Giá phải là số và ≥ 1000đ");
        return;
    }

    if (editIndex === -1) {
        let check = products.find(p => p.code === code);
        if (check) {
            alert("Mã sản phẩm đã tồn tại!");
            return;
        }

        let product = {
            name: name,
            code: code,
            price: Number(price)
        };

        products.push(product);
    }
    else {
        products[editIndex].code = code;
        products[editIndex].price = Number(price);
        products[editIndex].name = name;
        

        editIndex = -1;
    }

    renderTable();
    form.reset();
});

function deleteProduct(index) {
    products.splice(index, 1);
    renderTable();
}

function editProduct(index) {
    let p = products[index];

    codeInput.value = p.code;
    priceInput.value = p.price;
    nameInput.value = p.name;
    

    editIndex = index;
}