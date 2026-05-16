// NAVBAR SCROLL
    window.addEventListener("scroll", function(){

      let navbar = document.querySelector(".navbar-custom");

      if(window.scrollY > 50){
        navbar.classList.add("scrolled");
      }else{
        navbar.classList.remove("scrolled");
      }

    });

    // DARK MODE
    const darkBtn = document.getElementById("darkModeBtn");

    darkBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");

      const icon = darkBtn.querySelector("i");

      if(document.body.classList.contains("dark-mode")){
        icon.classList.remove("bi-sun-fill");
        icon.classList.add("bi-moon-stars-fill");
      }else{
        icon.classList.remove("bi-moon-stars-fill");
        icon.classList.add("bi-sun-fill");
      }
    });