const API_URL = '/api';

// INIT
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('merchant-list')) renderMerchantList();
    if (document.getElementById('cart-contents')) renderCart();
    if (document.getElementById('checkout-main')) renderCheckout();
    if (document.getElementById('order-history')) renderOrders();
});

// LOGIN
const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', async e => {
        e.preventDefault();

        const username = loginForm.username.value;
        const password = loginForm.password.value;

        const res = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: {'Content-Type':'application/json'},
            credentials: 'include',
            body: JSON.stringify({ username, password })
        });

        if (!res.ok) return Swal.fire('Error','Invalid login','error');

        window.location.href = 'home.html';
    });
}

// REGISTER
const registerForm = document.getElementById('register-form');
if (registerForm) {
    registerForm.addEventListener('submit', async e => {
        e.preventDefault();

        const username = registerForm.username.value;
        const password = registerForm.password.value;

        const res = await fetch(`${API_URL}/register`, {
            method: 'POST',
            headers: {'Content-Type':'application/json'},
            body: JSON.stringify({ username, password })
        });

        if (!res.ok) return Swal.fire('Error','Register failed','error');

        window.location.href = 'index.html';
    });
}

// MERCHANTS
async function renderMerchantList() {
    const res = await fetch(`${API_URL}/merchants`);
    const data = await res.json();

    document.getElementById('merchant-list').innerHTML =
        data.map(m => `
            <div>
                <h3>${m.name}</h3>
                <button onclick="viewMenu(${m.id})">View</button>
            </div>
        `).join('');
}

// MENU
async function viewMenu(id) {
    const res = await fetch(`${API_URL}/merchants/${id}`);
    const m = await res.json();

    document.getElementById('merchant-list').innerHTML = `
        <h2>${m.name}</h2>
        ${m.menu.map(i => `
            <div>
                ${i.name} - SRD ${i.price}
                <button onclick="addToCart(${i.id},'${i.name}',${i.price})">Add</button>
            </div>
        `).join('')}
    `;
}

// CART
function addToCart(id,name,price){
    let cart = JSON.parse(localStorage.getItem('cart'))||[];

    let item = cart.find(i=>i.id===id);
    if(item) item.quantity++;
    else cart.push({id,name,price:+price,quantity:1});

    localStorage.setItem('cart',JSON.stringify(cart));
}

function renderCart(){
    let cart = JSON.parse(localStorage.getItem('cart'))||[];

    let total=0;

    document.getElementById('cart-contents').innerHTML =
        cart.map((i,idx)=>{
            let t=i.price*i.quantity;
            total+=t;

            return `
                <div>
                    ${i.name} x ${i.quantity} = ${t}
                    <button onclick="update(${idx},1)">+</button>
                    <button onclick="update(${idx},-1)">-</button>
                </div>
            `;
        }).join('')
        + `<h3>Total: ${total}</h3>
           <button onclick="location='checkout.html'">Checkout</button>`;
}

function update(i,delta){
    let cart = JSON.parse(localStorage.getItem('cart'));
    cart[i].quantity+=delta;
    if(cart[i].quantity<=0) cart.splice(i,1);
    localStorage.setItem('cart',JSON.stringify(cart));
    renderCart();
}

// CHECKOUT
async function renderCheckout(){
    let cart = JSON.parse(localStorage.getItem('cart'))||[];

    const res = await fetch(`${API_URL}/cart/preview`,{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        credentials:'include',
        body:JSON.stringify({cart})
    });

    if(!res.ok) return;

    const data = await res.json();

    document.getElementById('checkout-main').innerHTML =
        `<h3>Total: ${data.total}</h3>
         <button onclick="placeOrder()">Place Order</button>`;
}

async function placeOrder(){
    let cart = JSON.parse(localStorage.getItem('cart'));

    const res = await fetch(`${API_URL}/orders`,{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        credentials:'include',
        body:JSON.stringify({cart})
    });

    if(!res.ok) return alert("Failed");

    localStorage.removeItem('cart');
    location='account.html';
}

// ORDERS + REORDER
async function renderOrders(){
    const res = await fetch(`${API_URL}/orders/me`,{
        credentials:'include'
    });

    if(!res.ok) return;

    const data = await res.json();

    document.getElementById('order-history').innerHTML =
        data.map(o=>`
            <div>
                Order #${o.id} - ${o.total_price}<br>
                ${o.items.map(i=>`${i.quantity}x ${i.name}`).join('<br>')}
                <br>
                <button onclick='reorder(${JSON.stringify(o.items)})'>
                    Order Again
                </button>
            </div>
        `).join('');
}

function reorder(items){
    let cart = JSON.parse(localStorage.getItem('cart'))||[];

    items.forEach(i=>{
        let existing = cart.find(c=>c.id===i.id);
        if(existing) existing.quantity+=i.quantity;
        else cart.push({...i});
    });

    localStorage.setItem('cart',JSON.stringify(cart));
    location='cart.html';
}