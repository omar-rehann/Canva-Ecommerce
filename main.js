let data = JSON.parse(window.localStorage.getItem("products")) || [];
let icon = document.querySelector(".nav");
let navbar = document.querySelector("nav");
let all_btn = document.querySelectorAll(".products .continer button");
let all_boxes = document.querySelectorAll(".products .content .box .buy ");
let login = document.querySelector(".log");

login.addEventListener("click", function() {
    Swal.fire({
        title: 'Login',
        html: '<input type="text" id="username" class="swal2-input" placeholder="Username">' +
            '<input type="password" id="password" class="swal2-input" placeholder="Password">',
        confirmButtonText: 'Sign In',
        showCancelButton: true,
        cancelButtonText: 'Cancel',
        allowOutsideClick: false, // يمنع الإغلاق عند الضغط خارج النافذة
        allowEscapeKey: false, // يمنع الإغلاق بزر Esc
        focusConfirm: false,
        preConfirm: () => {
            const username = Swal.getPopup().querySelector('#username').value;
            const password = Swal.getPopup().querySelector('#password').value;

            if (!username || !password) {
                Swal.showValidationMessage(`Please enter both username and password`);
            }

            return { username, password };
        }
    }).then((result) => {
        if (result.isConfirmed) {
            Swal.fire({
                title: 'Welcome!',
                text: `Hello, ${result.value.username}`,
                icon: 'success',
                confirmButtonText: 'OK'
            });
        }
    });
});

// start toggle navbar
icon.addEventListener("click", function() {
    navbar.classList.toggle("active");
    if (icon.classList.contains("fa-bars")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-x");

    } else {
        icon.classList.add("fa-bars");
        icon.classList.remove("fa-x");

    }
});
// start change buuton
all_btn.forEach((e, index) => {
    let parent = document.querySelector(".products .content");
    e.onclick = function() {

        if (index == 0) {
            let result = `
              <div class="row">
                    <div class="col-md-4">
                        <div class="box details_box lg-bg">
                            <span>New</span>
                            <img src="img/f1.jpg" class="w-100" alt="">
                            <p class="gray text-start mt-2">Adidas</p>
                            <h3 class="color text-start">Graphic Pulse T-Shirt</h3>
                            <div class="icon text-start">
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                            </div>
                            <div class="price mt-2 d-flex justify-content-between align-items-center ">
                                <h5 class="mt-2">$30</h5>
                                <i class="fa-solid fa-cart-shopping buy" style="background-color: #088178;color: white;padding: 10px;border-radius: 10px;cursor: pointer;"></i>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="box details_box lg-bg">
                            <span>Sale</span>
                            <img src="img/f2.jpg" class="w-100" alt="">
                            <p class="gray text-start mt-2">Puma</p>
                            <h3 class="color text-start">Urban Vibe T-Shirt</h3>
                            <div class="icon text-start">
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                            </div>
                            <div class="price mt-2 d-flex justify-content-between align-items-center ">
                                <h5 class="mt-2">$30</h5>
                                <i class="fa-solid fa-cart-shopping buy" style="background-color: #088178;color: white;padding: 10px;border-radius: 10px;cursor: pointer;"></i>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="box details_box lg-bg">
                            <span>Popular</span>
                            <img src="img/f3.jpg" class="w-100" alt="">
                            <p class="gray text-start mt-2">Nike</p>
                            <h3 class="color text-start">Street Flux T-Shirt</h3>
                            <div class="icon text-start">
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                            </div>
                            <div class="price mt-2 d-flex justify-content-between align-items-center ">
                                <h5 class="mt-2">$30</h5>
                                <i class="fa-solid fa-cart-shopping buy" style="background-color: #088178;color: white;padding: 10px;border-radius: 10px;cursor: pointer;"></i>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="box details_box lg-bg">
                            <span>New</span>
                            <img src="img/f4.jpg" class="w-100" alt="">
                            <p class="gray text-start mt-2">Adidas</p>
                            <h3 class="color text-start">Dynamic Core T-Shirt</h3>
                            <div class="icon text-start">
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                            </div>
                            <div class="price mt-2 d-flex justify-content-between align-items-center ">
                                <h5 class="mt-2">$30</h5>
                                <i class="fa-solid fa-cart-shopping buy" style="background-color: #088178;color: white;padding: 10px;border-radius: 10px;cursor: pointer;"></i>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="box details_box lg-bg">
                            <span>Sale</span>
                            <img src="img/f5.jpg" class="w-100" alt="">
                            <p class="gray text-start mt-2">Adidas</p>
                            <h3 class="color text-start">Neo Strike T-Shirt</h3>
                            <div class="icon text-start">
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                            </div>
                            <div class="price mt-2 d-flex justify-content-between align-items-center ">
                                <h5 class="mt-2">$30</h5>
                                <i class="fa-solid fa-cart-shopping buy" style="background-color: #088178;color: white;padding: 10px;border-radius: 10px;cursor: pointer;"></i>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="box details_box lg-bg">
                            <span>Sale</span>
                            <img src="img/f6.jpg" class="w-100" alt="">
                            <p class="gray text-start mt-2">Nike</p>
                            <h3 class="color text-start">TechFit Jogger Pants</h3>
                            <div class="icon text-start">
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                            </div>
                            <div class="price mt-2 d-flex justify-content-between align-items-center ">
                                <h5 class="mt-2">$30</h5>
                                <i class="fa-solid fa-cart-shopping buy" style="background-color: #088178;color: white;padding: 10px;border-radius: 10px;cursor: pointer;"></i>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="box details_box lg-bg">
                            <span>Sale</span>
                            <img src="img/f7.jpg" class="w-100" alt="">
                            <p class="gray text-start mt-2">Puma</p>
                            <h3 class="color text-start">CozyKnit Sweatshirt</h3>
                            <div class="icon text-start">
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                            </div>
                            <div class="price mt-2 d-flex justify-content-between align-items-center ">
                                <h5 class="mt-2">$30</h5>
                                <i class="fa-solid fa-cart-shopping buy" style="background-color: #088178;color: white;padding: 10px;border-radius: 10px;cursor: pointer;"></i>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="box details_box lg-bg">
                            <span>New</span>
                            <img src="img/f8.jpg" class="w-100" alt="">
                            <p class="gray text-start mt-2">Adidas</p>
                            <h3 class="color text-start">Bold Stripe T-Shirt</h3>
                            <div class="icon text-start">
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                            </div>
                            <div class="price mt-2 d-flex justify-content-between align-items-center ">
                                <h5 class="mt-2">$30</h5>
                                <i class="fa-solid fa-cart-shopping buy" style="background-color: #088178;color: white;padding: 10px;border-radius: 10px;cursor: pointer;"></i>
                            </div>
                        </div>
                    </div>
                </div>
            `
            parent.innerHTML = result;


        } else if (index == 1) {
            result = `
              <div class="row">
                    <div class="col-md-4">
                        <div class="box details_box lg-bg">
                            <span>New</span>
                            <img src="img/n1.jpg" class="w-100" alt="">
                            <p class="gray text-start mt-2">Under Armour</p>
                            <h3 class="color text-start">Tech Mesh T-Shirt</h3>
                            <div class="icon text-start">
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                            </div>
                            <div class="price mt-2 d-flex justify-content-between align-items-center ">
                                <h5 class="mt-2">$35</h5>
                                <i class="fa-solid fa-cart-shopping buy" style="background-color: #088178;color: white;padding: 10px;border-radius: 10px;cursor: pointer;"></i>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="box details_box lg-bg">
                            <span>Sale</span>
                            <img src="img/n2.jpg" class="w-100" alt="">
                            <p class="gray text-start mt-2">Reebok</p>
                            <h3 class="color text-start">Active Pulse T-Shirt</h3>
                            <div class="icon text-start">
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                            </div>
                            <div class="price mt-2 d-flex justify-content-between align-items-center ">
                                <h5 class="mt-2">$25</h5>
                                <i class="fa-solid fa-cart-shopping buy" style="background-color: #088178;color: white;padding: 10px;border-radius: 10px;cursor: pointer;"></i>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="box details_box lg-bg">
                            <span>Popular</span>
                            <img src="img/n3.jpg" class="w-100" alt="">
                            <p class="gray text-start mt-2">Asics</p>
                            <h3 class="color text-start">Core Flex T-Shirt</h3>
                            <div class="icon text-start">
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                            </div>
                            <div class="price mt-2 d-flex justify-content-between align-items-center ">
                                <h5 class="mt-2">$40</h5>
                                <i class="fa-solid fa-cart-shopping buy" style="background-color: #088178;color: white;padding: 10px;border-radius: 10px;cursor: pointer;"></i>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="box details_box lg-bg">
                            <span>New</span>
                            <img src="img/n4.jpg" class="w-100" alt="">
                            <p class="gray text-start mt-2">New Balance</p>
                            <h3 class="color text-start">Energy Flow T-Shirt</h3>
                            <div class="icon text-start">
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                            </div>
                            <div class="price mt-2 d-flex justify-content-between align-items-center ">
                                <h5 class="mt-2">$28</h5>
                                <i class="fa-solid fa-cart-shopping buy" style="background-color: #088178;color: white;padding: 10px;border-radius: 10px;cursor: pointer;"></i>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="box details_box lg-bg">
                            <span>Sale</span>
                            <img src="img/n5.jpg" class="w-100" alt="">
                            <p class="gray text-start mt-2">Columbia</p>
                            <h3 class="color text-start">Peak Pulse T-Shirt</h3>
                            <div class="icon text-start">
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                            </div>
                            <div class="price mt-2 d-flex justify-content-between align-items-center ">
                                <h5 class="mt-2">$22</h5>
                                <i class="fa-solid fa-cart-shopping buy" style="background-color: #088178;color: white;padding: 10px;border-radius: 10px;cursor: pointer;"></i>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="box details_box lg-bg">
                            <span>Sale</span>
                            <img src="img/n6.jpg" class="w-100" alt="">
                            <p class="gray text-start mt-2">Fila</p>
                            <h3 class="color text-start">Swift Vibe T-Shirt</h3>
                            <div class="icon text-start">
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                            </div>
                            <div class="price mt-2 d-flex justify-content-between align-items-center ">
                                <h5 class="mt-2">$32</h5>
                                <i class="fa-solid fa-cart-shopping buy" style="background-color: #088178;color: white;padding: 10px;border-radius: 10px;cursor: pointer;"></i>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="box details_box lg-bg">
                            <span>Sale</span>
                            <img src="img/n7.jpg" class="w-100" alt="">
                            <p class="gray text-start mt-2">Hummel</p>
                            <h3 class="color text-start">Dynamic Fit T-Shirt</h3>
                            <div class="icon text-start">
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                            </div>
                            <div class="price mt-2 d-flex justify-content-between align-items-center ">
                                <h5 class="mt-2">$27</h5>
                                <i class="fa-solid fa-cart-shopping buy" style="background-color: #088178;color: white;padding: 10px;border-radius: 10px;cursor: pointer;"></i>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="box details_box lg-bg">
                            <span>New</span>
                            <img src="img/n8.jpg" class="w-100" alt="">
                            <p class="gray text-start mt-2">Loro Piana</p>
                            <h3 class="color text-start">Elite Thread T-Shirt</h3>
                            <div class="icon text-start">
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                            </div>
                            <div class="price mt-2 d-flex justify-content-between align-items-center ">
                                <h5 class="mt-2">$45</h5>
                                <i class="fa-solid fa-cart-shopping buy" style="background-color: #088178;color: white;padding: 10px;border-radius: 10px;cursor: pointer;"></i>
                            </div>
                        </div>
                    </div>
                </div>
            `
            parent.style.transition = "all 2s";
            parent.innerHTML = result;
            console.log(parent)

        } else if (index == 2) {
            result = `
            <div class="row">
                    <div class="col-md-4">
                        <div class="box details_box lg-bg">
                            <span>New</span>
                            <img src="img/details-1.png" class="w-100" alt="">
                            <p class="gray text-start mt-2">The North Face</p>
                            <h3 class="color text-start">PeakPulse Hoodie</h3>
                            <div class="icon text-start">
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                            </div>
                            <div class="price mt-2 d-flex justify-content-between align-items-center ">
                                <h5 class="mt-2">$65</h5>
                                <i class="fa-solid fa-cart-shopping buy" style="background-color: #088178;color: white;padding: 10px;border-radius: 10px;cursor: pointer;"></i>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="box details_box lg-bg">
                            <span>Sale</span>
                            <img src="img/details-2.png" class="w-100" alt="">
                            <p class="gray text-start mt-2">Patagonia</p>
                            <h3 class="color text-start">FleeceSync Jacket</h3>
                            <div class="icon text-start">
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                            </div>
                            <div class="price mt-2 d-flex justify-content-between align-items-center ">
                                <h5 class="mt-2">$55</h5>
                                <i class="fa-solid fa-cart-shopping buy" style="background-color: #088178;color: white;padding: 10px;border-radius: 10px;cursor: pointer;"></i>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="box details_box lg-bg">
                            <span>Popular</span>
                            <img src="img/details-3.png" class="w-100" alt="">
                            <p class="gray text-start mt-2">Columbia</p>
                            <h3 class="color text-start">WinterCore Sweatshirt</h3>
                            <div class="icon text-start">
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                            </div>
                            <div class="price mt-2 d-flex justify-content-between align-items-center ">
                                <h5 class="mt-2">$70</h5>
                                <i class="fa-solid fa-cart-shopping buy" style="background-color: #088178;color: white;padding: 10px;border-radius: 10px;cursor: pointer;"></i>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="box details_box lg-bg">
                            <span>New</span>
                            <img src="img/details-4.png" class="w-100" alt="">
                            <p class="gray text-start mt-2">Arc'teryx</p>
                            <h3 class="color text-start">FrostLine Hoodie</h3>
                            <div class="icon text-start">
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                            </div>
                            <div class="price mt-2 d-flex justify-content-between align-items-center ">
                                <h5 class="mt-2">$80</h5>
                                <i class="fa-solid fa-cart-shopping buy" style="background-color: #088178;color: white;padding: 10px;border-radius: 10px;cursor: pointer;"></i>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="box details_box lg-bg">
                            <span>Sale</span>
                            <img src="img/cart-1.png" class="w-100" alt="">
                            <p class="gray text-start mt-2">Under Armour</p>
                            <h3 class="color text-start">ColdGear Pullover</h3>
                            <div class="icon text-start">
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                            </div>
                            <div class="price mt-2 d-flex justify-content-between align-items-center ">
                                <h5 class="mt-2">$50</h5>
                                <i class="fa-solid fa-cart-shopping buy" style="background-color: #088178;color: white;padding: 10px;border-radius: 10px;cursor: pointer;"></i>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="box details_box lg-bg">
                            <span>Sale</span>
                            <img src="img/cart-2.png" class="w-100" alt="">
                            <p class="gray text-start mt-2">Adidas</p>
                            <h3 class="color text-start">ThermoFit Jacket</h3>
                            <div class="icon text-start">
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                            </div>
                            <div class="price mt-2 d-flex justify-content-between align-items-center ">
                                <h5 class="mt-2">$60</h5>
                                <i class="fa-solid fa-cart-shopping buy" style="background-color: #088178;color: white;padding: 10px;border-radius: 10px;cursor: pointer;"></i>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="box details_box lg-bg">
                            <span>Sale</span>
                            <img src="img/cart-3.png" class="w-100" alt="">
                            <p class="gray text-start mt-2">Nike</p>
                            <h3 class="color text-start">StormShield Sweatshirt</h3>
                            <div class="icon text-start">
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                            </div>
                            <div class="price mt-2 d-flex justify-content-between align-items-center ">
                                <h5 class="mt-2">$58</h5>
                                <i class="fa-solid fa-cart-shopping buy" style="background-color: #088178;color: white;padding: 10px;border-radius: 10px;cursor: pointer;"></i>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                    </div>
                </div>
            `
            parent.style.transition = "all 2s";

            parent.innerHTML = result;
        }
    }


});

// start localstarore and show product
all_boxes.forEach((e) => {
    e.addEventListener("click", function() {
        let box = e.parentElement.parentElement;
        let product = {
            img_product: box.querySelector("img").src,
            matrial_product: box.querySelector("p").textContent,
            name_product: box.querySelector("h3").textContent,
            price_product: box.querySelector(".price h5").textContent
        }
        data.push(product);
        window.localStorage.setItem("products", JSON.stringify(data));
        showAddSuccess();
        showdata();

    })
});
// show data in page product
function showdata() {
    let tbody_table = document.querySelector("table tbody");
    tbody_table.innerHTML = ``;
    for (let i = 0; i <= data.length; i++) {
        let result = `
        <tr>
                            <td>${i}</td>
                            <td>${data[i].name_product}</td>
                            <td>${data[i].price_product}</td>
                            <td>${data[i].matrial_product}</td>
                            <td>
                               <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                                <i class="fa-solid fa-star" style="color: #FFD43B;"></i>
                            </td>
                            <td><img src="${data[i].img_product}" alt=""></td>
                    <td>
                    <i class="fa-solid fa-trash" style="color: red; cursor: pointer;" onclick="deleteItem(${i})"></i>
                    </td>


                        </tr>
        
        
        
        
        
        `
        tbody_table.innerHTML += result;

    }

};
// delete element from table 
function deleteItem(i) {
    data.splice(i, 1);
    window.localStorage.setItem("products", JSON.stringify(data));
    showdata();
}
// swet alert
function showAddSuccess() {
    Swal.fire({
        title: 'Product Added!',
        text: 'The product has been added successfully.',
        icon: 'success',
        timer: 1500,
        showConfirmButton: false
    });
}



showdata();
showdata();