const form = document.querySelector(".form")
const baseurl = 'https://shop-co-backend-k5f0.onrender.com'

const firstnameEl = document.querySelector(".firstname")
const lastnameEl = document.querySelector(".lastname")
const emailEl = document.querySelector(".email")
const passwordEl = document.querySelector(".password")
const submitEl = document.querySelector(".submit")

async function register(firstname, lastname, email, password) {


    const res = await fetch(`https://shop-co-backend-k5f0.onrender.com/api/auth/register`, {
        method: 'POST',
        headers: {
            'Content-Type': "application/json"
        },
        body: JSON.stringify({
            "firstName": firstname,
            "lastName": lastname,
            "email": email,
            "password": password,
        })
    })


    const data = await res.json()
    console.log(data);

    if (firstname.length === 0 || lastname.length === 0 || email.length === 0 || password.length === 0) {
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
    if (!(password.length > 6)) {
        iziToast.error({
            title: 'Hatolik!',
            message: "Parol 6 tadan ko'p bolishi shart!",
            onOpening: function () {
                submitEl.style.opacity = '1'
                submitEl.textContent = "Create new accaunt"
                submitEl.disabled = false
            }

        });
        return
    }

    if (!res.ok) {
        iziToast.warning({
            title: 'Hatolik!',
            message: 'Bu akkaunt bor',
            onOpening: function () {
                submitEl.style.opacity = '1'
                submitEl.textContent = "Create new account"
                submitEl.disabled = false
            }
        });
        return
    }




    iziToast.success({
        title: 'Ajoyib!',
        message: "Ro'yxatdan o'tdingiz",
        onOpening: function () {
            submitEl.style.opacity = '1'
            submitEl.textContent = "Create new accaunt"
            submitEl.disabled = false
        }

    });
    setTimeout(() => {
        window.location.href = "/pages/login.html";
    }, 2000);



}


form.addEventListener("submit", (e) => {
    e.preventDefault()
    submitEl.style.opacity = '0.6'
    submitEl.textContent = "kuting!"
    submitEl.disabled = true


    register(
        firstnameEl.value.trim(),
        lastnameEl.value.trim(),
        emailEl.value.trim(),
        passwordEl.value.trim(),
    )
})


