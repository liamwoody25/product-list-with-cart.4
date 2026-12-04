const itemBtn = document.querySelectorAll('.product-btn');
const insertBtn = document.querySelectorAll('.increase-btn');
const deleteBtn = document.querySelectorAll('.decrease-btn');
const QuanBtn = document.querySelectorAll('.quantity-content')
const cartContainer = document.querySelector('.cart-content')
const cartImageHolder = document.querySelector('.cart-placeholder-content');
const carbonImg = document.querySelector('.cart-cta')
const imageCard = document.querySelectorAll('.product-img');
const imgCard = document.querySelectorAll('.product-img-tablet')
const cardImage = document.querySelectorAll('.product-img-desktop')
const comfirmBtn = document.querySelector('.confirm-order-btn');
const modalContainer = document.querySelector('.confirmed-content');
const orderContent = document.getElementById('order-modal')


let cart = []


// this function sends a product 
function sendProductToCart(name, price, category, image) {

  for (let i = 0; i < cart.length; i+= 1) {
    if (cart[i].name === name) {
      cart[i].qty += 1
      return
    }
  }
  
  const product = {
    image: image,
    name: name,
    price: price,
    category: category,
    qty: 1
  }
  cart.push(product)
}





// this function adds a product to the cart
function addProduct() {
  let item = ''

  for (let i = 0; i < cart.length; i+= 1) {
    item += `
      <article class="cart-product-card">
          <button aria-label="remove-btn" class="remove-btn"><i class="bi bi-x-circle"></i></button>
        <div class="cart-title">
          <h3>${cart[i].name}</h3>

        <div class="cart-quantity">
          <span>${cart[i].qty}x</span>
          <p>@$ ${cart[i].price}</p>
          <p class="cart-price">$${(cart[i].price * cart[i].qty).toFixed(2)}</p>
        </div>
      </div>
    </article>
    `
  }

  
  cartContainer.innerHTML = item
  cartImageHolder.style.display = 'none'
  
  updateCart()
}





// this function removes a product from the cart
function removeProductFromCart(name,i) {
  const removeBtn = document.querySelectorAll('.bi-x-circle')[i];
  const productOutput = document.querySelectorAll('.quantity-output')[i];
  let showQuantity = Number(productOutput.innerText) - 1;

  if (showQuantity < 10) {
    showQuantity < 0
  }


  productOutput.innerText = showQuantity

  if (showQuantity === 0) {
    QuanBtn[i].style.display = 'none'
    imageCard[i].style.border = 'none'
    imgCard[i].style.border = 'none'
    cardImage[i].style.border = 'none'
    
  } else {
      
  }


  // this code removes the cart quantity output number from the cart
  document.getElementById('cart-output').innerText = showQuantity


  // this code removes a quatity off the product within the cart and removes it 
  for (let i = 0; i < cart.length; i += 1) {
    if (cart[i].name === name) {
        cart[i].qty -= 1
        
    if (cart[i].qty === 0) {
      cart.splice(i, 1)
      cartContainer.style.display = 'none'
      cartImageHolder.style.display = 'block'
      }
     
      return 
      }
      
    }

}





// this function adds the total price of the products thats being added
function updateCart() {
  let totalPrice = 0

  for (let i = 0; i < cart.length; i+= 1) {
    totalPrice += cart[i].price * cart[i].qty
  }


  cartContainer.innerHTML += `
    <div class="cart-total-content">
      <h3>Order Total</h3>
      <h2>$${totalPrice.toFixed(2)}</h2>
    </div>
  `


  
  carbonImg.style.display = 'flex'
  comfirmBtn.style.display = 'block'
  
}






// this function is for when the order modal pops up and shows all the product that have been confirmed
function confirmOrder() {
  
  let modalItem = ''

  let modalPrice = 0
  
    for (let i = 0; i < cart.length; i+= 1) {
    modalPrice += cart[i].price * cart[i].qty
  }


  for (let i = 0; i < cart.length; i+= 1) {

    modalItem += `
      <article class="modal-product-card">
        <div class="modal-item-content">
          <img class="product-modal-img" src="${cart[i].image}">
        <div class="modal-title">

            <h3>${cart[i].name}</h3>
          <div class="cart-quantity">
            <span>${cart[i].qty}x</span>
            <p>@$ ${cart[i].price}</p>
          </div>
        </div>
         
         </div>
         <p class="cart-price">$${(cart[i].price * cart[i].qty).toFixed(2)}</p>
      </article>
            `
    }

  modalContainer.innerHTML = modalItem
  comfirmBtn.styled.display = 'block'

 
  modalContainer.innerHTML += `
  <div class="modal-total-content">
    <h3>Order Total</h3>
    <h2>$${modalPrice.toFixed(2)}</h2>
  </div>
  `
}








// this item button event listener listens for when the product buttton is clicked
for (let i = 0; i < itemBtn.length; i += 1) {
  itemBtn[i].addEventListener('click', function(){
    const productOutput = document.querySelectorAll('.quantity-output')[i];
    const showQuantity = Number(productOutput.innerText) + 1

    if (showQuantity > 10 ) {
      showQuantity = 0;
    }
    
    productOutput.innerText = showQuantity

    QuanBtn[i].style.display = 'block'
    imageCard[i].style.border = '3px solid #C73B0F'
    imgCard[i].style.border = '3px solid #C73B0F'
    cardImage[i].style.border = '3px solid #C73B0F'


    // this code adds the cart quantity output number to the cart once the quantity button is clicked
    document.getElementById('cart-output').innerText = showQuantity


    // this code gets the data from the html data attribute
    const name = itemBtn[i].dataset.name
    const price = itemBtn[i].dataset.price
    const category = itemBtn[i].dataset.category
    const image = document.querySelectorAll('.product-img-tablet')[i].src
    sendProductToCart(name, price, category, image)
    // addProduct()
  })
}





// this item button event listener listens for when the increase buttton is clicked
for (let i = 0; i < insertBtn.length; i+= 1) {
  insertBtn[i].addEventListener('click', function(){

    // this code adds the product quantity output number to the quantity button
    const productOutput = document.querySelectorAll('.quantity-output')[i]
    const showQuantity = Number(productOutput.innerText) + 1

    if (showQuantity > 10) {
      showQuantity = 0;
    }

    productOutput.innerText = showQuantity
    

    // this code adds the cart quantity output number to the cart once the quantity button is clicked
    document.getElementById('cart-output').innerText = showQuantity


    // this code gets the data from the html data attribute
    const name = itemBtn[i].dataset.name
    const price = itemBtn[i].dataset.price
    sendProductToCart(name, price,)
    addProduct()
  })
}



for (let i = 0; i < deleteBtn.length; i+= 1) {
  deleteBtn[i].addEventListener('click', function(){
    const name = itemBtn[i].dataset.name
    removeProductFromCart(name, i)
    addProduct()
    // updateCart()
  })
}

comfirmBtn.addEventListener('click', function(){
  orderContent.style.display = 'block'
  orderContent.showModal()
  confirmOrder()
})

