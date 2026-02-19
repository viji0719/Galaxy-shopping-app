let main = document.getElementById("main");

async function fun() {
  try {
    let res = await fetch("https://fakestoreapi.com/products");
    let data = await res.json();
    console.log(data);

 
    alert("Products loaded successfully!");

    main.innerHTML = data
      .map((ele) => {
        return `
          <div class="items">
            <div class="image-container">
              <img src="${ele.image}" />
              <div class="icon-container">
                <i class="fa-regular fa-heart like-icon"></i>
                <i class="fa-solid fa-share share-icon"></i>
              </div>
            </div>
            <h1>${ele.title.slice(0, 20)}</h1>
            <p>${ele.category}</p>
            <p>$${ele.price}</p>
            <button class="cart-btn">Add to Cart</button>
            <button class="buy-btn">Buy Now</button>
          </div>
        `;
      })
      .join("");
    setTimeout(() => {
      alert("Enjoy your shopping!");
    }, 3000);
  } catch (err) {
    console.log("error");
    alert("Failed to load products!");
  }
}

fun();
