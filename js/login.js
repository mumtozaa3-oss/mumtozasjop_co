const form = document.querySelector(".form");
const emailEl = document.querySelector(".email");
const passwordEl = document.querySelector(".password");
const submitEl = document.querySelector(".submit")

async function login(email, pass) {
    try {
        const res = await fetch(
            "https://shop-co-backend-k5f0.onrender.com/api/auth/login",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },

                body: JSON.stringify({
                    email: email,
                    password: pass,
                }),
            }
        );

        const data = await res.json();

        console.log(await res);
        console.log(data);



        if (email.length === 0 || pass.length === 0) {
            iziToast.error({
                title: 'Hatolik!',
                message: "Iltimos inputlarni to'ldiring",
                onOpening: function () {
                    submitEl.style.opacity = '1'
                    submitEl.textContent = "Create new accaunt"
                    submitEl.disabled = false
                }
            });
            return
        }
        if (!email.endsWith("@gmail.com")) {
            iziToast.error({
                title: 'Hatolik!',
                message: 'Emailda hatolik!',
                onOpening: function () {
                    submitEl.style.opacity = '1'
                    submitEl.textContent = "Create new accaunt"
                    submitEl.disabled = false
                }
            });
            return
        }


        if (!res.ok) {
            iziToast.error({
                title: 'Hatolik!',
                message: "Bu account yo'q",
                onOpening: function () {
                    submitEl.style.opacity = '1'
                    submitEl.textContent = "Create new accaunt"
                    submitEl.disabled = false
                }
            });
            throw new Error("Bu account yo'q");

        } else {



            iziToast.success({
                title: 'Ajoyib!',
                message: "Ro'yxatdan o'tdingiz",
                onOpening: function () {
                    submitEl.style.opacity = '1'
                    submitEl.textContent = "Create new accaunt"
                    submitEl.disabled = false
                }
            }
            )
            setTimeout(() => {
                window.location.href = "/index.html";
            }, 2000);
        }
    } catch (error) {
        console.log(error);
    }
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    login(emailEl.value, passwordEl.value);


    submitEl.style.opacity = '0.6'
    submitEl.textContent = "kuting!"
    submitEl.disabled = true

});



