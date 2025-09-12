// Menu data structure
const menuLinks = [
  { text: 'about', href: '/about' },
  { text: 'catalog', href: '/catalog' },
  { text: 'orders', href: '/orders' },
  { text: 'account', href: '/account' },
];

const mainEl = document.querySelector("main");

mainEl.style.backgroundColor = "var(--main-bg)";
mainEl.innerHTML = "<h1>DOM Manipulation</h1>";

mainEl.classList.add("flex-ctr");

let topMenuEl = document.getElementById("top-menu");

topMenuEl.style.height = "100%";
topMenuEl.style.background = "var(--top-menu-bg)";
topMenuEl.classList.add("flex-around");

menuLinks.forEach(link => {
    let anchor = document.createElement("a");
    topMenuEl.appendChild(anchor);
    anchor.setAttribute("href", link.href);
    anchor.textContent = link.text;
})
// part 3
const subMenuEl = document.getElementById("sub-menu");
subMenuEl.style.height = "100%";
subMenuEl.style.backgroundColor = "var(--sub-menu-bg)";
subMenuEl.classList.add("flex-around");
subMenuEl.style.position = "absolute";
subMenuEl.style.top = "0";
// part 4

topMenuEl.addEventListener("click", function (evt) {
  const clickElement = evt.target;
  clickElement.preventDefault();
  
  if (clickElement.target.tagName != "A") return;
  topMenuLinks.forEach((link) => link.classList.remove("active"));
  clickElement.classList.toggle("active");

  console.log(evt.target.textContent);
  
  
})