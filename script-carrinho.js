function renderCartView(){
    const content = document.getElementById("content");
    if(state.cart.length===0){ content.innerHTML="<p class='empty'>Seu carrinho está vazio 😢</p>"; return; }
    const itemsHTML = state.cart.map(item=>{
        const product = PRODUCTS_DATA.find(p=>p.id===item.id);
        const total = (product.price*item.quantity).toFixed(2);
        return `<div class="cart-item">
            <img src="${product.images[0]}" alt="${product.name}">
            <div class="details">
                <h3>${product.name}</h3>
                <p>R$ ${product.price.toFixed(2)} cada</p>
                <p>Total: R$ ${total}</p>
                <div class="quantity-controls">
                    <button onclick="changeQuantity('${item.id}', -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity('${item.id}', 1)">+</button>
                    <button class="remove" onclick="removeItem('${item.id}')">Remover</button>
                </div>
            </div>
        </div>`;
    }).join('');
    const cartTotal = state.cart.reduce((sum,item)=>{ const product=PRODUCTS_DATA.find(p=>p.id===item.id); return sum+product.price*item.quantity; },0).toFixed(2);

    content.innerHTML = `<h2>Seu Carrinho</h2>${itemsHTML}<div class="cart-total">
        <p>Total: R$ ${cartTotal}</p>
        <button onclick="checkout()">Finalizar Compra via WhatsApp</button>
    </div>`;
}

function changeQuantity(id, delta){
    const item = state.cart.find(i=>i.id===id);
    if(!item) return;
    item.quantity += delta;
    if(item.quantity<=0) removeItem(id);
    localStorage.setItem("cart", JSON.stringify(state.cart));
    updateCartCount();
    renderCartView();
}

function removeItem(id){
    state.cart = state.cart.filter(i=>i.id!==id);
    localStorage.setItem("cart", JSON.stringify(state.cart));
    updateCartCount();
    renderCartView();
}

function checkout(){
    if(state.cart.length===0) return alert("Carrinho vazio!");
    let msg = "Olá! Gostaria de comprar:%0A";
    state.cart.forEach(item=>{
        const product = PRODUCTS_DATA.find(p=>p.id===item.id);
        msg += `${item.quantity}x ${product.name} - R$ ${(product.price*item.quantity).toFixed(2)}%0A`;
    });
    const total = state.cart.reduce((sum,item)=>{ const p=PRODUCTS_DATA.find(pr=>pr.id===item.id); return sum+p.price*item.quantity; },0).toFixed(2);
    msg += `Total: R$ ${total}`;
    window.open(`https://wa.me/SEUNUMEROWA?text=${msg}`, '_blank');
}





