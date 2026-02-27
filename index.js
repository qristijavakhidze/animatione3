const products = [
    {id:1,name:"Waffle with Berries",price:6.50,img:"https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445"},
    {id:2,name:"Vanilla Bean Crème Brûlée",price:7.00,img:"https://images.unsplash.com/photo-1470337458703-46ad1756a187"},
    {id:3,name:"Macaron Mix of Five",price:8.00,img:"https://images.unsplash.com/photo-1541781774459-bb2af2f05b55"},
    {id:4,name:"Classic Tiramisu",price:5.50,img:"https://images.unsplash.com/photo-1571877227200-a0d98ea607e9"},
    {id:5,name:"Pistachio Baklava",price:4.00,img:"https://unsplash.com/photos/brown-and-green-bread-with-green-leaves-bGAPRnJITpQ"},
    {id:6,name:"Lemon Meringue Pie",price:5.00,img:"https://images.unsplash.com/photo-1505253216365-3f9a6f47c9f0"},
    {id:7,name:"Red Velvet Cake",price:4.50,img:"https://images.unsplash.com/photo-1599785209793-3a17f7d0e8c1"},
    {id:8,name:"Salted Caramel Brownie",price:5.50,img:"https://images.unsplash.com/photo-1606312619070-d48b4c652a52"},
    {id:9,name:"Vanilla Panna Cotta",price:6.50,img:"https://images.unsplash.com/photo-1604908554025-8a6f7a1e9b4c"}
    ];
    
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    
    const productList=document.getElementById("productList");
    const cartItems=document.getElementById("cartItems");
    const cartCount=document.getElementById("cartCount");
    const emptyMsg=document.getElementById("emptyMsg");
    const totalPrice=document.getElementById("totalPrice");
    const totalBox=document.getElementById("totalBox");
    const confirmBtn=document.getElementById("confirmBtn");
    
    function saveCart(){
    localStorage.setItem("cart",JSON.stringify(cart));
    }
    
    function renderProducts(){
    products.forEach(product=>{
    const card=document.createElement("div");
    card.classList.add("card");
    
    card.innerHTML=`
    <img src="${product.img}">
    <h3>${product.name}</h3>
    <div class="price">$${product.price.toFixed(2)}</div>
    <button onclick="addToCart(${product.id}, this)">Add to Cart</button>
    `;
    
    productList.appendChild(card);
    });
    }
    
    function addToCart(id,btn){
    const item=cart.find(p=>p.id===id);
    
    if(item){item.quantity++;}
    else{
    const product=products.find(p=>p.id===id);
    cart.push({...product,quantity:1});
    }
    
    animateToCart(btn);
    updateCart();
    saveCart();
    }
    
    function increase(id){
    cart.find(p=>p.id===id).quantity++;
    updateCart();
    saveCart();
    }
    
    function decrease(id){
    const item=cart.find(p=>p.id===id);
    if(item.quantity>1){item.quantity--;}
    else{cart=cart.filter(p=>p.id!==id);}
    updateCart();
    saveCart();
    }
    
    function removeItem(id){
    cart=cart.filter(p=>p.id!==id);
    updateCart();
    saveCart();
    }
    
    function updateCart(){
    cartItems.innerHTML="";
    cartCount.textContent=cart.reduce((s,i)=>s+i.quantity,0);
    
    if(cart.length===0){
    emptyMsg.style.display="block";
    totalBox.style.display="none";
    confirmBtn.style.display="none";
    return;
    }
    
    emptyMsg.style.display="none";
    totalBox.style.display="flex";
    confirmBtn.style.display="block";
    
    let total=0;
    
    cart.forEach(item=>{
    total+=item.price*item.quantity;
    
    const div=document.createElement("div");
    div.classList.add("cart-item");
    
    div.innerHTML=`
    <div class="cart-top">
    <span>${item.name}</span>
    <span>$${(item.price*item.quantity).toFixed(2)}</span>
    </div>
    <div class="qty-controls">
    <button onclick="decrease(${item.id})">-</button>
    <span>${item.quantity}</span>
    <button onclick="increase(${item.id})">+</button>
    <span class="remove" onclick="removeItem(${item.id})">Remove</span>
    </div>
    `;
    
    cartItems.appendChild(div);
    });
    
    totalPrice.textContent="$"+total.toFixed(2);
    }
    
    confirmBtn.onclick=function(){
    alert("Order Confirmed 🎉");
    cart=[];
    updateCart();
    saveCart();
    };
    
    function animateToCart(btn){
    const img=btn.parentElement.querySelector("img");
    const rect=img.getBoundingClientRect();
    const cartRect=document.querySelector(".cart").getBoundingClientRect();
    
    const clone=img.cloneNode(true);
    clone.classList.add("fly");
    clone.style.left=rect.left+"px";
    clone.style.top=rect.top+"px";
    document.body.appendChild(clone);
    
    setTimeout(()=>{
    clone.style.left=cartRect.left+"px";
    clone.style.top=cartRect.top+"px";
    clone.style.opacity="0";
    clone.style.transform="scale(0.3)";
    },10);
    
    setTimeout(()=>clone.remove(),800);
    }
    
    renderProducts();
    updateCart();
    