const params = new URLSearchParams(window.location.search)
const id = params.get('id')
const num_view = document.querySelector('.num-view')
let commentListEl = document.querySelector('.comment-list')
let details_wr = document.querySelector('.details-wr')


async function getProductById(productId) {
    const res = await fetch(
        `https://shop-co-backend-k5f0.onrender.com/api/products/${productId}`,
        {
            method: "GET",
        },
    );
    const data = await res.json()
    console.log(productId);
    console.log(data);


    if (id === data._id) {
        productRender(data, details_wr)
        number();
        renderComments(data.comments, commentListEl)
        num_view.textContent = `(` + data.comments.length + `)`
        imgoz()
    }

}

getProductById(id)



async function getProducts() {
    const res = await fetch(
        "https://shop-co-backend-k5f0.onrender.com/api/products",
        {
            method: "GET",
        },
    );

    const data = await res.json();
    console.log(res);
    productsRender(data, newEl);
    console.log(data);

}


getProducts();



function productRender(obj, parent) {
    parent.innerHTML = `
        
                <div class="wrapper">
                    <div class="left">
                        <div class="small-images">
                            ${renderImgs(obj.images)}
                        </div>
                     <div class="big-image">
            ${`     ${obj.images[0]}`
            ? `<img src="${obj.images[0]}" alt="">`
            : `<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnS0EpUSKRCxPibwLJHNPEnw0HHZAAhxawEw&s" alt="">
            `}
                        </div>

                    </div>

                    <div class="right">

                        <h1 class="title">${obj.title}</h1>

                        <div class="rating">
                            <div class="stars">
                                <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i
                                    class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>

                            </div>
                            <p>4.5/5</p>
                        </div>

                        <div class="price">
                            <div class="new-price">${obj.price}</div>
                            <div class="old-price">$300</div>
                            <div class="discount">-40%</div>
                        </div>

                        <p class="desc">
            This graphic t-shirt which is perfect for any occasion. Crafted from a soft and breathable fabric, it offers superior comfort and style.
                        </p>

                        <hr>

                        <div class="label">Select Colors</div>

                        <div class="colors">
                            ${renderColors(obj.colors)}
                        </div>

                        <hr>

                        <div class="label">Choose Size</div>

                        <div class="sizes">
                          ${sizes(obj.size)}
                        </div>

                        <hr>

                        <div class="bottom">

                            <div class="count">
                                <span class="minus">–</span>
                                <span class="Btn jav">1</span>
                                <span class="plus">+</span>
                            </div>

<button class="cart" onclick='addToCart(${JSON.stringify(obj)})'>
    Add to Cart
</button>

                        </div>

                    </div>

                </div>
        
        `
}

function sizes(sizesArr) {

    return sizesArr.map((size) =>
        `
   <button class="size" onclick="classActive(this)">${size}</button>
                            `

    ).join("")
}

function classActive(btn) {
    const allBtn = document.querySelectorAll('.size')

    allBtn.forEach((but) => {
        but.classList.remove('active1');
    });

    btn.classList.add('active1');
}


function renderImgs(imgsArr) {


    return imgsArr.map((img) =>
        `

                            <div class="small-box ">
                                <img src="${img}" alt="">
                            </div>
                            `

    ).join("")
}

function renderColors(colorArr) {


    return colorArr.map(
        (color) =>
            `
<input hidden
class="radio-input"
name="color" 
type="radio"
id="${color}">


<label for="${color}"
class="color-label"
style="background-color: ${color}"></label>

                            `

    ).join("")
}

function number() {
    const plus = document.querySelector(".plus");
    const minus = document.querySelector(".minus");
    const jav = document.querySelector(".jav");

    let count = 0;
    plus.addEventListener("click", () => {
        count++;
        jav.textContent = count;
    });

    minus.addEventListener("click", () => {
        if (count <= 1) {
            return
        }
        count--;
        jav.textContent = count;
    });
}


// (tab)
const tabs = document.querySelectorAll(".tab");
const contentTabsEl = document.querySelectorAll(".content-tab");

tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        const tabId = tab.dataset.id;

        tabs.forEach((tab) => {
            tab.classList.remove("active");
        });

        tab.classList.add("active");

        contentTabsEl.forEach((contentTab) => {
            contentTab.classList.remove("active");

        })

        document.getElementById(tabId).classList.add("active")


    });
});


// (render comments)
function renderComments(arr, parent) {
    if (arr.length === 0) {
        parent.innerHTML = "<h1>THERE IS NO COMMENTS</h1>"
        return
    }

    parent.innerHTML = arr
        .map(
            (comment) => `




                        <div class="card    ">
  <div class="card-top">
                    <div class="stars">
${star(comment.userRate)}
                    </div>

                        <div class="dots">•••</div>
                  
  </div>
                        <div class="user">
                            <h3>${comment.user}</h3>
                           <i class="fa-solid fa-circle-check chek"></i>
                        </div>

                    

                  

                    <p class="text">
                           ${comment.comment}
                    </p>

                    <div class="date">
                      ${formatDate(comment.posted)}
                    </div>

                </div>
      `
        )
        .join("");
}

function formatDate(ISO) {
    const date = new Date(ISO);

    const formattedDate = new Intl.DateTimeFormat("en-EN", {
        month: "long",
        day: "numeric",
        year: "numeric",
    }).format(date);

    return formattedDate;
}







// (product also like)
const newEl = document.querySelector('.new-cards')
function productsRender(arr, parent) {
    parent.innerHTML = arr.map(

        (product) => `

                  <a href="/pages/details.html?id=${product._id}">
                    <div class="pr-card">
                        <div class="pr-card-img">
                            <img src="${product.images[0]}" alt="">
                        </div>
                        <h4>${product.title}</h4>
                        <div class="card-info">
                            <div class="stars">
                                <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i
                                    class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star-half"></i>
                            </div>
                            <div class="card-rate"><span class="rate"> 4.5/</span>5</div>
                        </div>

                        <b>
                            <div class="card-numbers">${product.price} <span class="old">$160</span> <span
                                    class="card-sale">-20%</span> </div>
                        </b>

                    </div>

                  </a>

`


    )

        .join("");

}


// (img ozgaradi)

function imgoz() {

    const smallImgs = document.querySelectorAll(".small-box img")
    const bigImg = document.querySelector(".big-image img")

    smallImgs[0].parentElement.classList.add("active-img")

    smallImgs.forEach((img) => {

        img.addEventListener("click", () => {

            bigImg.src = img.src

            smallImgs.forEach((item) => {
                item.parentElement.classList.remove("active-img")
            })

            img.parentElement.classList.add("active-img")

        })

    })





}



//(star)

function star(el) {
    let star = ""

    for (let i = 0; i < el; i++) {
        star += ` <i class="fa-solid fa-star"></i>`
    }

    return star

}





// (Telegram bot)

document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".form");

    form.addEventListener("submit", function (e) {
        e.preventDefault();



        const name = form.querySelector(".name").value.trim();
        const number = form.querySelector(".number").value.trim();
        const message = form.querySelector(".textarea").value.trim();



        if (name === "") {
            Swal.fire({
                title: "Xatolik",
                text: "Ismni kiriting",
                icon: "warning"
            });
            return;
        }

        if (!number.startsWith("998")) {
            Swal.fire({
                title: "Xatolik",
                text: "Telefon raqam +998 bilan boshlanishi kerak",
                icon: "warning"
            });
            return;
        }

        if (number.length !== 12) {
            Swal.fire({
                title: "Xatolik",
                text: "Telefon raqamingizni toliq kiriting",
                icon: "warning"
            });
            return;
        }


        if (message === "") {
            Swal.fire({
                title: "Xatolik",
                text: "Izohni kiriting",
                icon: "warning"
            });
            return;
        }



        // Telegram API uchun kerakli ma’lumotlar
        const token = "8477145983:AAF3lJcUK1M1nI0OUIHGsXW1zAUwG0k1udM";
        const chat_id = "8039980142";
        const telegramUrl = `https://core.telegram.org/bots/api${token}/sendMessage`;

        const text = `
📩 *Yangi ariza!*
👤 Ismi: *${name}*
📞 Telefon: *${number}*
💬 Izoh: ${message}
    `;
        console.log(text);

        // API orqali yuborish
        fetch(telegramUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                chat_id: chat_id,
                text: text,
            }),

        })
            .then(res => res.json())
            .then(data => {
                console.log(data);

                if (data.ok) {
                    Swal.fire({
                        title: "Yuborildi",
                        text: "Xabar muvaffaqiyatli jo'natildi",
                        icon: "success"
                    });
                    form.reset();
                } else {
                    Swal.fire({
                        title: "Xatolik",
                        text: data.description || "Xatolik yuz berdi",
                        icon: "error"
                    });
                }
            })
            .catch(error => {
                console.error(error);
                Swal.fire({
                    title: "Xatolik",
                    text: "Server bilan ulanishda muammo",
                    icon: "error"
                });
            });
    });
});






function addToCart(product) {

    const activeSize = document.querySelector(".size.active1");

    const activeColor = document.querySelector(
        'input[name="color"]:checked'
    );
    const kopligi = document.querySelector(".jav").textContent

    const cartProduct = {
        id: product._id,
        title: product.title,
        price: product.price,
        image: product.images[0],
        color: activeColor ? activeColor.id : null,
        size: activeSize ? activeSize.textContent : null,
        quantity: kopligi,
        category: product.category,
        type: product.type,

    };

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(cartProduct);

    localStorage.setItem("cart", JSON.stringify(cart));

    iziToast.success({
        title: "Qo'shildi",
        message: "Mahsulot cartga qo'shildi",
        position: 'topRight'
    });

    setTimeout(() => {
        window.location.href = "/pages/cart.html";
    }, 1200);
}






const addCommentBtn = document.querySelector('.write-rew')
const addCommentModalEl = document.querySelector('.add-comment__modal')
const commentCloseBtn = document.querySelector('.comment-close')
const userCommentEl = document.querySelector('.user-comment')
const userRateEl = document.querySelector('.user-rate')


addCommentBtn.addEventListener('click', () => {
    addCommentModalEl.classList.add("add-active")
})

commentCloseBtn.addEventListener('click', () => {
    addCommentModalEl.classList.remove("add-active")
})



async function addComment(productId) {

    const res = await fetch(
        `https://shop-co-backend-k5f0.onrender.com/api/products/${productId}/comments`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5ZGNiYWRkNjIwMjFhNGZmNTg3MDVjYyIsImVtYWlsIjoiamFsb2xpZGRpbkBnbWFpbC5jb20iLCJmaXJzdE5hbWUiOiJKYWxvbGlkZGluIiwibGFzdE5hbWUiOiJBcW9pZGRpbm92Iiwicm9sZSI6InVzZXIiLCJpYXQiOjE3NzkzNTg5ODgsImV4cCI6MTc3OTQ0NTM4OH0.2Ry3to96_lO95JvxqW7LHqYrumhfZVOQjmDuavYTH18",

            },
            body: JSON.stringify({
                userRate: userRateEl.value,
                comment: userCommentEl.value,
            }),



        },
    );




    const data = await res.json();
    console.log(data);



}


addCommentModalEl.addEventListener("submit", (e) => {
    e.preventDefault()
    addComment(id)
    addCommentModalEl.classList.remove("add-active")
})