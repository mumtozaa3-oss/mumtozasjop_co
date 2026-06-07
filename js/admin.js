const form = document.querySelector(".form");
const price = document.querySelector(".price");
const title = document.querySelector(".title");
const size = document.querySelector(".size");
const colors = document.querySelector(".colors");
const images = document.querySelector(".file");
const type = document.querySelector(".type");
const category = document.querySelector(".category");
const description = document.querySelector(".description");

const baseUrl = "https://shop-co-backend-k5f0.onrender.com"
const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5ZDVjODM1ZGFlZDE3OGE1NTQyYzdlZCIsImVtYWlsIjoiYWRtaW5AZ21haWwuY29tIiwiZmlyc3ROYW1lIjoiYWRtaW4iLCJsYXN0TmFtZSI6ImFkbWluIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzgwNDc1NjUxLCJleHAiOjE3ODA1NjIwNTF9.9vp_fFxW-lVfCiU0uWEI9o7cfVJuTQ5xeIm6wUvUaag"

form.addEventListener("submit", (e) => {
    e.preventDefault()
    addProduct()
})

async function addProduct() {
    try {
        const formData = new FormData()
        formData.append("title", title.value)
        formData.append("price", price.value)
        formData.append("size", size.value)
        formData.append("colors", colors.value)
        formData.append("type", type.value)
        formData.append("category", category.value)
        formData.append("description", description.value)
        formData.append("images", images.files[0])

        const res = await fetch(`${baseUrl}/api/products/with-images`, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${TOKEN}`
            },
            body: formData,
        })

        console.log(await res);

        if (!res.ok) {
            throw new Error("Qo'shilmadi , resda xatolik")
        }

    } catch (error) {
        console.log(error);
        return
    }

    setTimeout(() => {
        window.location.href = "/pages/admin.html"
    }, 2000);
}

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

const newEl = document.querySelector('.products-edit')
let ina = 0;

function productsRender(arr, parent) {
    parent.innerHTML = arr.map(
        (product, index) => {
            ina = index + 1;
            return `
                <div class="product">
                    <div class="product-info">
                        <p class="tr">${ina}</p>
                        <p class="imgs"><img src=${product.images} alt=""></p>
                        <p>${product.title}</p>
                        <p>${product.price}</p>
                        <p>-20%</p>
                        <p>5</p>
                    </div>
                    <div class="product-change">
                        <div class="pen edit-btn" data-id="${product._id}">
                            <i class="fa-solid fa-pen"></i>
                        </div>
                        <div class="trash delete-btn" data-id="${product._id}">
                            <i class="fa-solid fa-trash"></i>
                        </div>
                    </div>
                </div>
            `
        }
    ).join("");

    // Har safar render qilganda delete va edit eventlarini qo'shish
    deleteProduct()
    editProduct()
}

// delete function

function deleteProduct() {
    const deleteBtns = document.querySelectorAll(".delete-btn")

    deleteBtns.forEach(deleteBtn => {
        deleteBtn.addEventListener("click", async () => {
            const deleteItemId = deleteBtn.dataset.id

            const isConfirmed = confirm("Rostdan ham o'chirmoqchimisiz?")

            if (!isConfirmed) {
                return
            }

            const res = await fetch(`${baseUrl}/api/products/${deleteItemId}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${TOKEN}`
                }
            })

            const data = await res.json()
            console.log(data);

            getProducts()
        })
    })
}

// edit function

const editModal = document.querySelector(".edit-modal")
const editForm = document.querySelector(".edit-form")
const editTitle = document.querySelector(".edit-title")
const editPrice = document.querySelector(".edit-price")
const editColors = document.querySelector(".edit-colors")
let editItemId = null

function editProduct() {
    const editBtns = document.querySelectorAll(".edit-btn")

    editBtns.forEach(editBtn => {
        editBtn.addEventListener("click", () => {
            editItemId = editBtn.dataset.id
            editModal.style.display = "flex"
        })
    })
}

editForm.addEventListener("submit", async (e) => {
    e.preventDefault()

    const res = await fetch(`${baseUrl}/api/products/${editItemId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${TOKEN}`
        },
        body: JSON.stringify({
            "title": editTitle.value,
            "price": editPrice.value,
            "colors": editColors.value
        })
    })

    const data = await res.json()
    console.log(data);

    editForm.reset()
    editModal.style.display = "none"
    getProducts()
})

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        editModal.style.display = "none"
    }
})