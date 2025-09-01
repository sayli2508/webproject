document.addEventListener("DOMContentLoaded", () => {
  let productId = localStorage.getItem("productId");
  let products = JSON.parse(localStorage.getItem("products"));
  let productDetails = document.getElementById("productDetails");

  if (productId && products) {
    let selectProduct = products.find((v) => {
      return v.id == productId;
    });
    if (selectProduct) {
      productDetails.innerHTML = `
            <div id="container">
                <div id="leftImg">
                    <img id="imgs" src="${selectProduct.thumbnail}"/>
                </div>
                
                <div id="rigthContent">
                    <h1>${selectProduct.title}</h1>
                    <p><b> ${selectProduct.title}</b></p>
                    <p><b>Brand:</b> ${selectProduct.brand}</p>
                    <p><b>category: </b>${selectProduct.category}</p>
                    <p><b>description:</b> ${selectProduct.description}</p>
                    <p><b>Price:$</b> $${selectProduct.price}</p>
                    <p><b>Rating:</b> ${selectProduct.rating} ☆☆☆</p>
                    <div id="btns">
                        <div id="add"><button id="addCard"><i id="addCardIcon" class="fa-solid fa-cart-shopping"></i> Add Card</button></div>
                        <div id="viewMore"><button id="view" onClick="viewMore(${selectProduct.id})"><i class="fa-solid fa-bolt"></i>Back to home</button></div>
                    </div>
                </div>
            </div>
            `;
            document.getElementById("addCard").addEventListener("click",()=>{
                addToCart(selectProduct);
            })
            document.getElementById("view").addEventListener("click",()=>{
                window.location.href="./home.html"
            })
    } else {
      productDetails.innerHTML = `
            <p>No product found</p>
            `;
    }
  } else {
    productDetails.innerHTML = `<p>Product not found</p>`;
  } 
});

function addToCart(product){
  let cart = JSON.parse(localStorage.getItem("cart")) || []
  cart.push(product)
  localStorage.setItem("cart",JSON.stringify(cart))
  alert("Product added succesfully!!")
}