document.addEventListener("DOMContentLoaded",()=>{
    displayCart()
})
function displayCart(){
    let cart = JSON.parse(localStorage.getItem("cart")) || []
    let cartContent = document.getElementById("cartContent")
    let totalPrice = document.getElementById("totalPrice")

    cartContent.innerHTML = ""; 
    let totalBill = 0 ;
    if(cart.length === 0){
        cartContent.innerHTML = `<p class="empty-message">Your Cart is empty. <span><a href="./home.html">Go to shoppping</a></span></p>`
        totalPrice.innerHTML = ""
    }
    cart.map((product,i)=>{
        totalBill += product.price;
        let productElem = document.createElement("div")
        productElem.setAttribute("class","product-info")
        productElem.innerHTML=` 
            <div id="img-prod">
                <div class="img">
                    <img src="${product.thumbnail}" alt="${product.title}" />
                </div>
                <div class="product-details">
                    <h2>${product.title}</h2>
                    <p><b>Brand:</b> ${product.brand}</p>
                    <p><b>Category:</b> ${product.category}</p>
                    <p><b>Description:</b> ${product.description}</p>
                    <p><b>Rating:</b> ${product.rating} ☆☆☆</p>
                    <p><b>Price:$</b> ${product.price.toFixed(2)}</p>
                </div>
            </div>
            <button class="remove-btn" data-index="${i}">Remove</button>
        `
        cartContent.appendChild(productElem)
    })
    
    totalPrice.innerHTML=`<h2>Total Price: $ <i class='fa-solid fa-indian-rupee-sign'></i> ${totalBill.toFixed(2)}</h2>`

    // Add event listeners for remove buttons
    let removeBtns = document.querySelectorAll('.remove-btn');
    removeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            let index = parseInt(this.getAttribute('data-index'));
            removeFromCart(index);
        });
    });
}

function removeFromCart(index){
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}
displayCart();


















































































































// document.addEventListener("DOMContentLoaded",()=>{
//     displayproduct();
// })

// function displayproduct(){
//     let cart=JSON.parse(localStorage.getItem("cart")) || [];
//     let cartcontent=document.getElementById("cartcontent");
//     let totalprice=document.getElementById("totalprice");

// }

// cart.map((product,index)=>{
//     // console.log(product,index);
//     totalamount=product.price * 85;
//     let productElem=document.createElement("div")
//     productElem.setAttribute("class","product-info");
//     productElem.innerHTML=`
//             <div id="img-prod">
//                 <div class="img">
//                     <img src="${product.thumbnail}" alt="${product.title}" />
//                 </div>
//                 <div class="product-details">
//                     <h2>${product.title}</h2>
//                     <p><b>Brand:</b> ${product.brand}</p>
//                     <p><b>Category:</b> ${product.category}</p>
//                     <p><b>Description:</b> ${product.description}</p>
//                     <p><b>Rating:</b> ${product.rating} ☆☆☆</p>
//                     <p><b>Price:$</b> ${product.price.toFixed(2)}</p>
//                 </div>
//             </div>
//             <button class="remove-btn" data-index="${i}">Remove</button>
        
//     `
//     ;
//     cartcontent.appendChild(productElem);
// })
// totalprice.innerHTML=`<h2>total amount:${totalamount}</h2>`

// function deletefromcart(index){
//     // console.log(index);
//     let cart=JSON.parse(localStorage.getItem("cart")) || [];
//     cart.splice(index,1);
//     // console.log(cart);
//     localStorage.setItem("cart",JSON.stringify(cart));
//     displayproduct()
    

    
// }

























