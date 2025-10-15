let cnt_fluid = document.querySelector(".container_fluid");
let burger = document.querySelector(".burger");
let all_h1 = document.querySelectorAll("h1");
let all_p = document.querySelectorAll("p");
let all_img = document.querySelectorAll("img");
let section_1 = document.querySelector(".section_1");
let menu = document.getElementById("menu");


burger.addEventListener("click", (e) => {
  e.stopPropagation();
  burger.classList.toggle("active");
  menu.classList.toggle("show");
});


document.addEventListener("click", (e) => {
  const target = e.target;
  if (!menu.contains(target) && !burger.contains(target)) {
    burger.classList.remove("active");
    menu.classList.remove("show");
  }
});


const menuLinks = document.querySelectorAll(".menu a");
menuLinks.forEach(link => {
  link.addEventListener("click", () => {
    burger.classList.remove("active");
    menu.classList.remove("show");
  });
});


async function getTopAnime() {
  try {
    let res = await fetch("https://api.jikan.moe/v4/top/anime");
    let data = await res.json();
    let animeList = data.data;

    section_1.innerHTML = "";

    animeList.forEach(a => {
      let link = document.createElement("a");
      link.href = a.url;         
      link.target = "_blank";     
      link.classList.add("anime-card");

     
      link.innerHTML = `
        <img src="${a.images.jpg.image_url}" alt="${a.title}">
        <h3>${a.title}</h3>
        <p>Рейтинг: ${a.score ?? "N/A"}</p>
      `;


      section_1.appendChild(link);
    });
  } catch (err) {
    console.error("Ошибка загрузки:", err);
  }
}

getTopAnime();

renderFilter(data_names)

  
function find_s() {
    let val = inp.value.trim().toLowerCase()
    let filtered = data_names.filter(item =>
        item.name.toLowerCase().includes(val)
    )
    renderFilter(filtered, val)
}

function debounce(func, delay) {
    let timer
    return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => func(...args), delay)
    }
}

inp.addEventListener("input", debounce(find_s, 200))