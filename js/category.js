
const search = document.querySelector('.search-top');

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




    let filtered = []



    search.addEventListener('input', () => {

        filtered = data.filter((el) =>

            el.title.toLowerCase().includes(search.value)

        );


        productsRender(filtered, newEl);


        return filtered

    });



}

getProducts();

const newEl = document.querySelector('.new-cards')

function render(arr) {
    renderProducts(arr, newEl);
}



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
