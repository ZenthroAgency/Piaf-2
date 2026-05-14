// Datos del menú
const menu = [
  {
    name: "Huevos Benedictinos",
    desc: "Huevos pochados sobre brioche de la casa con tocino crujiente y holandesa aterciopelada. Servidos con papas a las hierbas.",
    
  },
  {
    name: "Pulpo a la Parrilla",
    desc: "Pulpo tierno asado con aceite de pimentón ahumado y cítricos quemados. Especialidad de la casa para paladares exigentes.",
    
  },
  {
    name: "Enfrijoladas de Cochinita",
    desc: "Cochinita pibil de cocción lenta envuelta en tortillas delicadas, bañadas en reducción de frijol. Favorita local — 10/10.",
    
  },
  {
    name: "Croissant & Café de Olla",
    desc: "Croissant de mantequilla horneado en casa, acompañado de café de olla mexicano con canela y piloncillo.",
    
  },
];

// Reseñas
const reviews = [
  {
    quote: "Deliciosos desayunos, hay muchas opciones que cuesta trabajo decidirte. Las enfrijoladas de cochinita pibil 10/10. Altamente recomendado.",
    author: "Chuchita Pérez",
    role: "Local Guide",
  },
  {
    quote: "Lugar muy fifí, los precios elevados, pero para ocasiones especiales lo vale. La atención es buena y los sabores muy aceptables.",
    author: "Reader Feliz",
    role: "Local Guide · 874 fotos",
  },
  {
    quote: "Excelente lugar para desayunar, el café está rico y el panecito también. Los meseros son muy serviciales y el ambiente muy tranquilo.",
    author: "Dra. Sol Pastrana",
    role: "Local Guide · 2,884 fotos",
  },
];

// Render del menú
const menuList = document.getElementById("menuList");
if (menuList) {
  menuList.innerHTML = menu.map(item => `
    <div>
      <div class="menu-item-info">
        <h4>${item.name}</h4>
        <p>${item.desc}</p>
      </div>
    </div>
  `).join("");
}

// Render de reseñas
const reviewsList = document.getElementById("reviewsList");
if (reviewsList) {
  reviewsList.innerHTML = reviews.map(r => `
    <figure>
      <blockquote>"${r.quote}"</blockquote>
      <figcaption>
        <div class="author">${r.author}</div>
        <div class="role">${r.role}</div>
      </figcaption>
    </figure>
  `).join("");
}

// Smooth scroll mejorado para enlaces internos
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", e => {
    const id = a.getAttribute("href");
    if (id.length > 1) {
      const el = document.querySelector(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  });
});
