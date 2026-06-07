const data = localStorage.getItem('cart');
let cartEl = document.querySelector('.cart-left')
let subtotal_all = document.querySelector('.subtotal-all')
let discount = document.querySelector('.discount')
let total = document.querySelector('.total-all')
let fee = document.querySelector('.fee')
const cart = JSON.parse(data);
console.log(cart);


const all_totals = JSON.parse(localStorage.getItem("all_total")) || []






function getProducts() {
    productRender(cart, cartEl)
    if (cartEl.innerHTML === "") {
        cartEl.innerHTML = "Savatda hechnima yo'q!";
        discount.textContent = "0"
        total.innerHTML = "0"
        fee.textContent = "0 "
        subtotal_all.textContent = "0"

    }
    subt()

    number()
}


getProducts();



function productRender(obj, parent) {
    parent.innerHTML = obj.map(

        (obj) =>


            `
                  <div class="cart-item">

                        <div class="item-left">
                            <img src="${obj.image}" alt="">

                            <div class="item-info">
                                <h2>${obj.title}</h2>

                                <p>Size: ${obj.size}</p>
                                <p>Color: ${obj.color}</p>

                                <h3>$${obj.price}</h3>
                            </div>
                        </div>

                        <div class="item-right">

                              <i 
                        class="fa-solid fa-trash"></i>

                            <div class="count">
                                <button class="minus">-</button>
                                <span class="quan">${obj.quantity}</span>
                                <button class="plus">+</button>
                            </div>

                        </div>

                    </div>
        
        `
    ).join("")



    let trashBtns = document.querySelectorAll('.fa-trash');

    trashBtns.forEach((btn) => {

        btn.addEventListener('click', () => {

            let btndel = btn;

            cart.splice(btndel, 1);

            localStorage.setItem('cart', JSON.stringify(cart))

            getProducts();


        });

    });

}



let promo = document.querySelector('.promo-input');
let apply = document.querySelector('.apply');
let prdol = document.querySelector('.pr-dol')
let dis = document.querySelector('.dis-dis')

apply.addEventListener('click', function () {


    if (promo.value === "Finex-dev" || promo.value === "qq") {
        discount.textContent = total.textContent
        dis.textContent = "Discount (-15%)"
        promo.value = ""

        iziToast.success({
            title: "Ishladi",
            message: "Promokod ishladi ! Siz 15% lik chegirmaga ega boldingiz!",
            position: 'topRight'
        });

        total.textContent = (
            Number(total.textContent / 100) * 85

        ).toFixed(2);




        discount.textContent = (discount.textContent - total.textContent).toFixed(2);


    }
    else {
        return
    }



})


function number() {

    const pluss = document.querySelectorAll(".plus");
    const minus = document.querySelectorAll(".minus");



    pluss.forEach((btn) => {

        btn.addEventListener('click', () => {

            let jav = btn.parentElement.querySelector(".quan");

            jav.textContent++;

            obj.quantity = Number(jav.textContent);

            subt();

            localStorage.setItem(
                'cart',
                JSON.stringify(cart)
            );

        });

    });

    minus.forEach((btn) => {

        btn.addEventListener('click', () => {

            let jav = btn.parentElement.querySelector(".quan");

            if (jav.textContent <= 1) {
                return;
            }

            jav.textContent--;



            obj.quantity = Number(jav.textContent);

            subt();

            localStorage.setItem(
                'cart',
                JSON.stringify(cart)
            );



        });

    });

}

function subt() {

    const subtotal = cart.reduce((sum, item) => {

        return sum + item.price * item.quantity;

    }, 0);



    subtotal_all.textContent = subtotal.toFixed(2);



    total.textContent = (Number(subtotal_all.textContent - discount.textContent - fee.textContent)).toFixed(2);



    const all_total = {

        subtotal: subtotal_all.textContent,

        discount: discount.textContent,

        fee: fee.textContent,

        total: total.textContent

    };


    localStorage.setItem("all_total", JSON.stringify(all_total)
    );



}










// (Telegram bot savat)

document.addEventListener("DOMContentLoaded", () => {
    const form2 = document.querySelector(".form2");

    form2.addEventListener("submit", function (e) {
        e.preventDefault()

        // Telegram API uchun kerakli ma’lumotlar
         const token = "8477145983:AAF3lJcUK1M1nI0OUIHGsXW1zAUwG0k1udM";
        const chat_id = "8039980142";
        const telegramUrl = `https://core.telegram.org/bots/api${token}/sendMessage`;

        const text = `
📩 *Yangi harid!*
💵: Jami sotib olingan mahsulot narxi $${total.textContent}
    `;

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
            .then(data2 => {
                console.log(data2);

                if (cartEl.innerHTML === "Savatda hechnima yo'q!") {
                    Swal.fire({
                        title: "Savat bosh!",
                        text: data2.description || "Sizning savatingiz bo'sh",
                        icon: "warning"
                    });
                }
                else {

                    if (data2.ok) {
                        Swal.fire({
                            title: "Sotib olindi",
                            text: "Siz mahsulotingizni sotib oldingiz",
                            icon: "success"
                        });


                        localStorage.removeItem("cart");

                        localStorage.removeItem("all_total");
                        cartEl.innerHTML === ""
                        cartEl.innerHTML = "Savatda hechnima yo'q!";
                        discount.textContent = "0"
                        total.innerHTML = "0"
                        fee.textContent = "0 "
                        subtotal_all.textContent = "0"
                        setTimeout(() => {
                            window.location.href = "/index.html";
                        }, 1200);
                        form2.reset();
                    } else {
                        Swal.fire({
                            title: "Xatolik",
                            text: data2.description || "Xatolik yuz berdi",
                            icon: "error"
                        });
                    }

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

