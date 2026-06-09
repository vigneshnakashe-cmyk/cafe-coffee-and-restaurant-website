document.addEventListener("DOMContentLoaded", () => {

const navLinks = document.querySelectorAll(".nav-menu .nav-link");
const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloseButton = document.querySelector("#menu-close-button");

if(menuOpenButton){
    menuOpenButton.addEventListener("click", () => {
        document.body.classList.add("show-mobile-menu");
    });
}

if(menuCloseButton){
    menuCloseButton.addEventListener("click", () => {
        document.body.classList.remove("show-mobile-menu");
    });
}

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        document.body.classList.remove("show-mobile-menu");
    });
});

});

function toggleSidebar() {
    document.getElementById("sidebar").classList.toggle("active");
}

const cartIcon = document.querySelector(".cart-icon");
const cartTab = document.querySelector(".cart-tab");
const closeBtn = document.querySelector(".close-btn");

// Open / Close by bag icon
cartIcon.addEventListener("click", () => {
    cartTab.classList.toggle("active");
});

// Close button
closeBtn.addEventListener("click", (e) => {
    e.preventDefault();
    cartTab.classList.remove("active");
});

emailjs.init("cfT2ASpPDe3XDySvu");

document.getElementById("contact-form").addEventListener("submit", function(e) {
    e.preventDefault();

    emailjs.send(
        "service_9m7215t",
        "template_tod6n8j",
        {
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            message: document.getElementById("message").value,
            table: document.getElementById("table").value,
            cafe: document.getElementById("cafe").value
        }
    )
    .then(function() {
        alert("Form Submitted Successfully!");
        document.getElementById("contact-form").reset();
    })
    .catch(function(error) {
    console.log("ERROR:", error);
    alert(JSON.stringify(error));
});
});

let total = 0;
let count = 0;

document.addEventListener("click", function(e){

    if(e.target.classList.contains("plus")){
        let qty = e.target.parentElement.querySelector(".qty");
        qty.innerText = Number(qty.innerText) + 1;
    }

    if(e.target.classList.contains("minus")){
        let qty = e.target.parentElement.querySelector(".qty");

        if(Number(qty.innerText) > 1){
            qty.innerText = Number(qty.innerText) - 1;
        }
    }

    if(e.target.classList.contains("add-cart")){

        const btn = e.target;

        const name = btn.dataset.name;
        const price = Number(btn.dataset.price);
        const image = btn.dataset.image;

        const qty = Number(
            btn.parentElement.querySelector(".qty").innerText
        );

        const cartList = document.querySelector(".cart-list");

        const item = document.createElement("div");


item.innerHTML = `
<div class="cart-row" data-price="${price}" data-qty="${qty}">
    <img src="${image}" class="cart-img" alt="${name}">

    <div class="cart-info">
        <h5>${name}</h5>
        <p>Qty: ${qty}</p>
        <p>₹${price * qty}</p>
        <button class="delete-cart-item">Delete</button>
    </div>
</div>
`;

        cartList.appendChild(item);

        total += price * qty;
        count += qty;

        document.querySelector(".cart-total").innerText =
            "₹" + total;

        document.querySelector(".cart-count").innerText =
            count;
    }
});    


document.addEventListener("click", function(e){

    if(e.target.classList.contains("delete-cart-item")){

        const item =
        e.target.closest(".cart-row");

        if(e.target.classList.contains("delete-cart-item")){

    const item = e.target.closest(".cart-row");

    if(item){

        const priceText = item.querySelector("p:last-of-type").innerText;
        const price = Number(priceText.replace("₹",""));

        const qtyText = item.querySelector("p:nth-of-type(1)").innerText;
        const qty = Number(qtyText.replace("Qty: ",""));

        total -= price;
        count -= qty;

        document.querySelector(".cart-total").innerText = "₹" + total;
        document.querySelector(".cart-count").innerText = count;

        item.remove();
    }
}
    }

});

const cartBtn = document.getElementById("cart-btn");


if(closeBtn && cartTab){
    closeBtn.addEventListener("click", (e) => {
        e.preventDefault();
        cartTab.classList.remove("active");
    });
}

document.addEventListener("DOMContentLoaded", () => {

    const clickSound = document.getElementById("clickSound");

    // Select all clickable buttons
    const clickableElements = document.querySelectorAll(
        ".nav-link, .order-now, .contact-us, .add-to-cart, .quantity-btn, .cart-icon, button"
    );

    clickableElements.forEach(element => {
        element.addEventListener("click", () => {
            clickSound.currentTime = 0; // restart sound
            clickSound.play().catch(err => console.log(err));
        });
    });

});

document.addEventListener("DOMContentLoaded", () => {

    const clickSound = document.getElementById("clickSound");

    document.addEventListener("click", (e) => {

        const target = e.target.closest(
            "button, .nav-link, .cart-icon, .add-to-cart, .quantity-btn, a"
        );

        if (target) {
            clickSound.currentTime = 0;
            clickSound.play().catch(() => {});
        }
    });

});

document.querySelector(".checkout-btn").addEventListener("click", function() {

    let cartData = document.querySelector(".cart-list").innerText;

    let message = "New Order:%0A%0A" + cartData;

    window.open(
        "https://wa.me/91?text=" + message,
        "_blank"
    );
});

const orderData = cartItems.join(", ");

emailjs.send("service_hkalldf", "template_tod6n8j", {
    order: orderData
})
.then(() => {
    alert("Order Sent!");
});

document.getElementById("checkout-btn").addEventListener("click", function(e) {
    e.preventDefault();
    alert("Checkout Clicked");
});

function mpTogglePlay() {
  if (mpIsPlaying) {
    mpAudio.pause();
    mpIsPlaying = false;
    mpUpdateUI();
  } else {
    if (!mpAudio.src || mpAudio.src === window.location.href) {
      mpAudio.src = mpTracks[mpCurrentIdx].url;
    }
    mpAudio.load();
    mpAudio.play().then(() => {
      mpIsPlaying = true;
      mpUpdateUI();
    }).catch(err => {
      alert("Audio play nahi hua: " + err.message);
    });
  }
}

function mpLoadTrack(idx, autoplay) {
  mpCurrentIdx = idx;
  const t = mpTracks[idx];
  mpAudio.src = t.url;
  mpAudio.load();
  mpTrackName.textContent = t.name;
  mpTrackSub.textContent  = t.sub;
  mpRenderList();
  if (autoplay) {
    mpAudio.play().then(() => {
      mpIsPlaying = true;
      mpUpdateUI();
    }).catch(() => {});
  }
}

function addEmoji(emoji){
document.getElementById("message").value += emoji;
}

let likes=0;

document.getElementById("likeBtn")
.addEventListener("click",()=>{
likes++;
document.getElementById("likeCount").innerText=likes;
});

function shareWebsite(){

if(navigator.share){

navigator.share({
title:"Coffee Shop",
text:"Visit our Coffee Shop Website",
url:window.location.href
});

}else{

navigator.clipboard.writeText(window.location.href);
alert("Website Link Copied");
}
}

document.getElementById("photo")
.addEventListener("change",function(){

const file=this.files[0];

if(file){

const reader=new FileReader();

reader.onload=function(e){

document.getElementById("preview").src=e.target.result;
document.getElementById("preview").style.display="block";

}

reader.readAsDataURL(file);
}
});
