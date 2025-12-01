let state = {
    cart: [],
    selectedCategory: "Todos",
    modal: { open: false, productId: null, currentIndex: 0 }
};

const PRODUCTS_DATA = [
    { id: "p0001", name: "NIKE Air Max Classic", images: ["img/tenis-nike-1-a.jpg","img/tenis-nike-1-b.jpg","img/tenis-nike-1-c.jpg"], price: 79.99, category: "NIKE" },
    { id: "p0002", name: "NIKE Air Max Classic 2", images: ["img/tenis-nike-2-a.jpg","img/tenis-nike-2-b.jpg"], price: 79.99, category: "NIKE" },
    { id: "p003", name: "NIKE Runner Flyknit", images: ["img/tenis-nike-3-a.jpg","img/tenis-nike-3-b.jpg"], price: 79.99, category: "NIKE" },
    { id: "p004", name: "NIKE Court Vision", images: ["img/tenis-nike-4-a.jpg","img/tenis-nike-4-b.jpg"], price: 79.99, category: "NIKE" },
    { id: "p005", name: "NIKE Jordan Retro", images: ["img/tenis-nike-5-a.jpg","img/tenis-nike-5-b.jpg"], price: 79.99, category: "NIKE" },
    { id: "p0009", name: "FILA Básico", images: ["img/tenis-fila-3-a.jpg","img/tenis-fila-3-b.jpg"], price: 79.99, category: "FILA" },
    { id: "p0012", name: "FILA Street Style", images: ["img/tenis-fila-4-a.jpg","img/tenis-fila-4-b.jpg"], price: 79.99, category: "FILA" },
    { id: "p0016", name: "FILA Disruptor Branco", images: ["img/tenis-fila-5-a.jpg"], price: 79.99, category: "FILA" },
    { id: "p0020", name: "FILA Comfort Plus", images: ["img/tenis-fila-6-a.jpg"], price: 79.99, category: "FILA" },
    { id: "p0027", name: "FILA Low Top", images: ["img/tenis-fila-9-a.jpg"], price: 79.99, category: "FILA" },
    { id: "p0013", name: "ADIDAS Neo Essential", images: ["img/tenis-adidas-3-a.jpg"], price: 79.99, category: "ADIDAS" },
    { id: "p0017", name: "ADIDAS Grand Court", images: ["img/tenis-adidas-4-a.jpg","img/tenis-adidas-4-c.jpg"], price: 79.99, category: "ADIDAS" },
    { id: "p0006", name: "SPEED RACE Black", images: ["img/tenis-speed-1-a.jpg"], price: 79.99, category: "SPEED" },
    { id: "p0010", name: "SPEED Casual Light", images: ["img/tenis-speed-3-a.jpg"], price: 79.99, category: "SPEED" },
    { id: "p0014", name: "SPEED Trail Pro", images: ["img/tenis-speed-4-a.jpg"], price: 79.99, category: "SPEED" },
    { id: "p0018", name: "SPEED Urban Low", images: ["img/tenis-speed-5-a.jpg"], price: 79.99, category: "SPEED" },
    { id: "p0022", name: "SPEED LightWeight", images: ["img/tenis-speed-6-a.jpg","img/tenis-speed-6-c.jpg"], price: 79.99, category: "SPEED" },
    { id: "p0028", name: "SPEED Black Edition", images: ["img/tenis-speed-7-a.jpg","img/tenis-speed-7-b.jpg"], price: 79.99, category: "SPEED" }
];

// ------------------ UTIL ------------------
function formatPrice(price) { return `R$ ${price.toFixed(2)}`; }
function updateCartCount() { 
    const count = state.cart.reduce((s,i)=>s+i.quantity,0);
    document.getElementById("cart-count").innerText = count;
}

// ------------------ FILTRO ------------------
function setCategory(cat){ state.selectedCategory = cat; renderProductList(); }

// ------------------ PRODUTOS ------------------
function renderProductList(){
    const list = document.getElementById("product-list");
    const search = document.getElementById("search-input").value.toLowerCase();
    const filtered = PRODUCTS_DATA.filter(p=>{
        const matchCat = state.selectedCategory==="Todos" || p.category===state.selectedCategory;
        return matchCat && p.name.toLowerCase().includes(search);
    });

    if(filtered.length===0){
        list.innerHTML="<p style='grid-column:1/-1;text-align:center;'>Nenhum produto encontrado 😢</p>";
        return;
    }

    list.innerHTML = filtered.map(p=>{
        return `
        <div class="card" id="card-${p.id}">
            <div class="card-img-container">
                ${p.images.map((img,i)=>`<img src="${img}" style="display:${i===0?'block':'none'}">`).join("")}
                <button class="carousel-btn prev" onclick="prevCardImage('${p.id}')">&#10094;</button>
                <button class="carousel-btn next" onclick="nextCardImage('${p.id}')">&#10095;</button>
            </div>
            <h3>${p.name}</h3>
            <p>${formatPrice(p.price)}</p>
            <button onclick="addToCart('${p.id}')">Adicionar</button>
            <button onclick="openModal('${p.id}')">Detalhes</button>
        </div>
        `;
    }).join("");
}

function nextCardImage(id){
    const container = document.querySelector(`#card-${id} .card-img-container`);
    const imgs = container.querySelectorAll("img");
    let current = Array.from(imgs).findIndex(img=>img.style.display==="block");
    imgs[current].style.display="none";
    current=(current+1)%imgs.length;
    imgs[current].style.display="block";
}

function prevCardImage(id){
    const container = document.querySelector(`#card-${id} .card-img-container`);
    const imgs = container.querySelectorAll("img");
    let current = Array.from(imgs).findIndex(img=>img.style.display==="block");
    imgs[current].style.display="none";
    current=(current-1+imgs.length)%imgs.length;
    imgs[current].style.display="block";
}

// ------------------ MODAL ------------------
function openModal(id){
    const product = PRODUCTS_DATA.find(p=>p.id===id);
    const modal = document.getElementById("modal");
    modal.style.display="flex";
    state.modal.open = true;
    state.modal.productId = id;
    state.modal.currentIndex = 0;

    const content = modal.querySelector(".modal-content");
    content.innerHTML = `
        <span class="close" onclick="closeModal()">&times;</span>
        <h2>${product.name}</h2>
        <div class="modal-carousel">
            ${product.images.map((img,i)=>`<img src="${img}" class="modal-img" style="display:${i===0?'block':'none'}">`).join("")}
            <button class="carousel-btn prev" onclick="prevModalImage()">&#10094;</button>
            <button class="carousel-btn next" onclick="nextModalImage()">&#10095;</button>
        </div>
        <p>${formatPrice(product.price)}</p>
        <button onclick="addToCart('${id}'); closeModal()">Adicionar ao Carrinho</button>
    `;
}

function closeModal(){
    document.getElementById("modal").style.display="none";
    state.modal.open=false;
}

function nextModalImage(){
    const modal = document.getElementById("modal");
    const imgs = modal.querySelectorAll(".modal-img");
    imgs[state.modal.currentIndex].style.display="none";
    state.modal.currentIndex=(state.modal.currentIndex+1)%imgs.length;
    imgs[state.modal.currentIndex].style.display="block";
}

function prevModalImage(){
    const modal = document.getElementById("modal");
    const imgs = modal.querySelectorAll(".modal-img");
    imgs[state.modal.currentIndex].style.display="none";
    state.modal.currentIndex=(state.modal.currentIndex-1+imgs.length)%imgs.length;
    imgs[state.modal.currentIndex].style.display="block";
}

// ------------------ CARRINHO ------------------
function addToCart(id){
    const item = state.cart.find(i=>i.productId===id);
    if(item) item.quantity++;
    else state.cart.push({productId:id, quantity:1});
    renderCart(); updateCartCount();
}

function removeFromCart(id){
    state.cart = state.cart.filter(i=>i.productId!==id);
    renderCart(); updateCartCount();
}

function renderCart(){
    const itemsDiv = document.getElementById("cart-items");
    itemsDiv.innerHTML = "";
    if(state.cart.length===0){
        itemsDiv.innerHTML="<p>Seu carrinho está vazio 😢</p>";
        document.getElementById("cart-total").innerText="Total: R$ 0.00";
        return;
    }

    let total=0;
    state.cart.forEach(i=>{
        const p = PRODUCTS_DATA.find(prod=>prod.id===i.productId);
        const subtotal = p.price*i.quantity;
        total+=subtotal;

        itemsDiv.innerHTML += `
        <div class="cart-item">
            <img src="${p.images[0]}">
            <div class="cart-item-details">
                <h4>${p.name}</h4>
                <p>Qtd: ${i.quantity}</p>
                <p>Subtotal: ${formatPrice(subtotal)}</p>
            </div>
            <button class="remove-btn" onclick="removeFromCart('${i.productId}')">Remover</button>
        </div>
        `;
    });

    document.getElementById("cart-total").innerText = `Total: ${formatPrice(total)}`;
}

function openCart(){ document.getElementById("cart").style.display="block"; renderCart(); }
function closeCart(){ document.getElementById("cart").style.display="none"; }

function checkoutWhatsApp(){
    if(state.cart.length===0){ alert("Carrinho vazio!"); return; }
    let msg="Olá! Gostaria de comprar:\n";
    state.cart.forEach(i=>{
        const p = PRODUCTS_DATA.find(prod=>prod.id===i.productId);
        msg+=`${p.name} x${i.quantity} = ${formatPrice(p.price*i.quantity)}\n`;
    });
    const total = state.cart.reduce((s,i)=>s+PRODUCTS_DATA.find(p=>p.id===i.productId).price*i.quantity,0);
    msg+=`Total: ${formatPrice(total)}`;
    window.open(`https://wa.me/5513997679355?text=${encodeURIComponent(msg)}`,"_blank");
}

// ------------------ INICIALIZAÇÃO ------------------
document.getElementById("cart-btn").addEventListener("click", openCart);
document.addEventListener("DOMContentLoaded", ()=>{ renderProductList(); updateCartCount(); });






























