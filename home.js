let products=[];

function fetchData() {
    fetch("https://dummyjson.com/products").then((res)=>{
        return res.json();
    }).then((val)=>{
        // console.log(val.products);
        products=val.products;
        // console.log(products);
        localStorage.setItem("products",JSON.stringify(products))
        fetchProducts(products)
})
    
}
fetchData();


function fetchProducts(products) {
    // console.log("fetchProduct",product)
    let output="";
    products.map((v)=>{
        let price = Math.ceil(v.price *80);
        let rate = Math.round (v.rating);
        // console.log(rate);
        // console.log(price);
        output +=`
        <main>
            <img src="${v.images[0]}"/>      
            <h2 id="title">${v.title}</h2>
            <p id="rating"><span id="rating-box">Rating:${"⭐".repeat(rate)}</p>
        
                <p id="price"><strong>Price:</strong><span id="cost"><i class="fa-solid fa-indian-rupee-sign"></i>${Math.floor(v.price*  85.5)}</span></p>
            
            <button id="view" onclick="viewmore(${v.id})">View More</button>
            
       </main>
        
        `
    })
    document.getElementById("containerBox").innerHTML=output;
}
document
.getElementById("searchbtn")
.addEventListener("input",function searchItem(event){
    let searchTerm = event.target.value.toLowerCase();
    let filteredProduct = products.filter((v)=>{
        return (
            v.title.toLowerCase().includes(searchTerm) || 
            v.category.toLowerCase().includes(searchTerm)
        )
    })
    fetchProducts(filteredProduct);
})

function viewmore(productId){
    // console.log(productId);
    localStorage.setItem("productId",productId);
    window.location.href="./viewmore.html"
    
}
fetchData();



