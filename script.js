
const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector(".navigation");

if (menuButton && navigation) {

  menuButton.addEventListener("click", () => {

    const open = navigation.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", String(open));

    menuButton.textContent = open ? "Close" : "Menu";

  });

  navigation.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

      navigation.classList.remove("open");

      menuButton.setAttribute("aria-expanded", "false");

      menuButton.textContent = "Menu";

    });

  });

}

const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}
