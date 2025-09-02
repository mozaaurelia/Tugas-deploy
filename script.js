document.querySelector("form").addEventListener("submit", function(event) {
    setTimeout(() => {
      location.reload();
    },500);
    });

    function toggleMenu() {
        const navLinks = document.querySelector('.nav-links');
        navLinks.classList.toggle('active');
    }
  
      function toggleMenu() {
          const navLinks = document.querySelector('.nav-links');
          navLinks.classList.toggle('active');
      }