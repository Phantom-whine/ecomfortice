"use strict";

/**
 * navbar toggle
 */

const navOpenBtn = document.querySelector("[data-nav-open-btn]");
const navbar = document.querySelector("[data-navbar]");
const navCloseBtn = document.querySelector("[data-nav-close-btn]");
const overlay = document.querySelector("[data-overlay]");

const elemArr = [navCloseBtn, overlay, navOpenBtn];

for (let i = 0; i < elemArr.length; i++) {
  elemArr[i].addEventListener("click", function () {
    navbar.classList.toggle("active");
    overlay.classList.toggle("active");
  });
}

/**
 * toggle navbar & overlay when click any navbar-link
 */

const navbarLinks = document.querySelectorAll("[data-navbar-link]");

for (let i = 0; i < navbarLinks.length; i++) {
  navbarLinks[i].addEventListener("click", function () {
    navbar.classList.toggle("active");
    overlay.classList.toggle("active");
  });
}

/*Mail Sending Options */

const url = "https://lifesciencemedia.in/fastapi/send-email";

const sendmailbtn = document.getElementById("form-submit-btn");
const namefield = document.getElementById("name-field");
const emailfield = document.getElementById("email");
const servicefield = document.getElementById("service-field");
const contactfield = document.getElementById("contact-field");
const loader = document.getElementById("loaderContainer");




sendmailbtn.addEventListener("click", function () {
 
 
 
  if (namefield.value==''|| emailfield.value==''|| servicefield.value==''|| contactfield.value==''){
 
    alert("Fields are empty !");
 
  }
  else{


    //  set the loader going
 
    loader.style.display = "flex";

    const data = {
      Name: namefield.value,
      Email: emailfield.value,
      Phone: contactfield.value,
      servicefield: servicefield.value,
    };
  
    fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        loader.style.display = "none";
        document.getElementById("succes-text").style.display = "flex";
  
        setTimeout(function () {
          document.getElementById("succes-text").style.display = "none";
          document.getElementById('quoteModal').style.display = 'none';
          window.location.href = '/'; 
          //Hide the loader container after the task is complete
  
        }, 300);
  
        console.log("Success:", data);
      })
      .catch((error) => {
        loader.style.display = "none";
        console.error("Error:", error);
      });
   }

  }

  );

/**
 * header & go-top-btn active
 * when window scroll down to 400px
 */

const header = document.querySelector("[data-header]");
const goTopBtn = document.querySelector("[data-go-top]");

window.addEventListener("scroll", function () {
  if (window.scrollY >= 400) {
    header.classList.add("active");
    goTopBtn.classList.add("active");
  } else {
    header.classList.remove("active");
    goTopBtn.classList.remove("active");
  }
});
