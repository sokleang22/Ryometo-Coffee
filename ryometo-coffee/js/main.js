/* 1. EDIT YOUR BUSINESS DETAILS HERE */
const CONFIG = {
  address: "[Street address], Siem Reap, Cambodia",
  mapQuery: "Siem Reap, Cambodia", // your full address for the map
  hours: "[Opening days and hours]",
  phone: "[Phone number]",
  email: "[Email address]",
  whatsapp: "", // digits only, with country code
  facebook: "",
  instagram: "",
  tiktok: "", // full profile links
};
/* 2. PHOTOS: replace a value with e.g. 'images/hero.jpg' */
const U = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=75`;
const IMG = {
  hero: U("1495474472287-4d71bcdd2085"),
  beans: U("1447933601403-0c6688de566e"),
  cafe: U("1554118811-1e0d58224f24"),
  interior: U("1501339847302-ac426a4a7cbb"),
  exterior: U("1559925393-8be0ec4767c8"),
  cup: U("1509042239860-f550ce710b93"),
  pour: U("1442512595331-e89e73853f31"),
  espresso: U("1510591509098-f4fdc6d0ff04"),
  latte: U("1572442388796-11668a67e53d"),
  iced: U("1461023058943-07fcbe16d735"),
  signature: U("1517701550927-30cf4ba1dba5"),
  tea: U("1556679343-c7306c1976bc"),
  matcha: U("1515823064-d6e0c04616a7"),
  croissant: U("1555507036-ab1f4038808a"),
  cake: U("1578985545062-69928b1d9587"),
};
/* 3. MENU: [name, category, price, photo, description] (sample data) */
const MENU = [
  [
    "Espresso",
    "Espresso",
    2,
    "espresso",
    "A short, rich shot with a smooth crema.",
  ],
  [
    "Macchiato",
    "Espresso",
    2.5,
    "espresso",
    "Espresso marked with a spoon of milk foam.",
  ],
  [
    "Cappuccino",
    "Hot Coffee",
    3,
    "latte",
    "Espresso, steamed milk and deep foam.",
  ],
  ["Flat White", "Hot Coffee", 3.25, "cup", "Double espresso with silky milk."],
  [
    "Iced Latte",
    "Iced Coffee",
    3.25,
    "iced",
    "Espresso and cold milk over ice.",
  ],
  [
    "Cold Brew",
    "Iced Coffee",
    3.5,
    "signature",
    "Steeped slowly for a mellow cup.",
  ],
  [
    "Palm Sugar Latte",
    "Signature Drinks",
    3.75,
    "signature",
    "Espresso, milk and Cambodian-style palm sugar.",
  ],
  [
    "Coconut Cloud Coffee",
    "Signature Drinks",
    4,
    "iced",
    "Iced coffee topped with coconut cream.",
  ],
  ["Matcha Latte", "Tea & Other", 3.5, "matcha", "Whisked matcha with milk."],
  [
    "Lemongrass Iced Tea",
    "Tea & Other",
    2.75,
    "tea",
    "Bright, fragrant and refreshing.",
  ],
  [
    "Butter Croissant",
    "Pastries & Desserts",
    2.5,
    "croissant",
    "Flaky layers with a golden crust.",
  ],
  [
    "Chocolate Cake",
    "Pastries & Desserts",
    3.5,
    "cake",
    "A dense, dark slice to share or keep.",
  ],
];

const $ = (s) => document.querySelector(s),
  $$ = (s) => document.querySelectorAll(s);
document.documentElement.classList.add("js");
const photos = (root) =>
  root
    .querySelectorAll("[data-img]")
    .forEach((i) => (i.src = IMG[i.dataset.img]));
$$("[data-c]").forEach((e) => (e.textContent = CONFIG[e.dataset.c]));
$$(".map").forEach(
  (m) =>
    (m.src = `https://maps.google.com/maps?q=${encodeURIComponent(CONFIG.mapQuery)}&output=embed`),
);
$$("[data-social]").forEach((a) => {
  const url = CONFIG[a.dataset.social];
  if (url) {
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
  } else {
    a.href = "#";
    a.onclick = (e) => {
      e.preventDefault();
      show(`<p>Our ${a.textContent} page is coming soon.</p>`);
    };
  }
});
$("#year").textContent = new Date().getFullYear();

/* Popup, shared by product details, order and lightbox */
const modal = $("#modal"),
  body = modal.lastElementChild;
function show(html) {
  body.innerHTML = html;
  photos(body);
  if (!modal.open) modal.showModal();
}
$(".close").onclick = () => modal.close();
modal.onclick = (e) => {
  if (e.target === modal) modal.close();
};

/* WhatsApp order */
let cart = {};
try {
  cart = JSON.parse(localStorage.getItem("ryometo-cart")) || {};
} catch (e) {}
function save() {
  $(".count").textContent = Object.values(cart).reduce((a, b) => a + b, 0);
  try {
    localStorage.setItem("ryometo-cart", JSON.stringify(cart));
  } catch (e) {}
}
function order() {
  const items = MENU.map((m, i) => [m, i]).filter(([, i]) => cart[i]);
  if (!items.length)
    return show(
      '<h2>Your order</h2><p>Nothing added yet.</p><a class="btn" href="menu.html">Browse the menu</a>',
    );
  const total = items.reduce((t, [m, i]) => t + m[2] * cart[i], 0).toFixed(2);
  show(
    "<h2>Your order</h2>" +
      items
        .map(
          ([m, i]) =>
            `<p class="row"><span>${m[0]}</span><span><button class="link" data-qty="-1" data-i="${i}" aria-label="Remove one">−</button> ${cart[i]} <button class="link" data-qty="1" data-i="${i}" aria-label="Add one">+</button></span></p>`,
        )
        .join("") +
      `<p><b>Total: $${total}</b></p><label>Your name<input id="who"></label><button class="btn" id="send">Send on WhatsApp</button><p id="note" role="status"></p>`,
  );
  $("#send").onclick = () => {
    if (!CONFIG.whatsapp)
      return ($("#note").textContent =
        "WhatsApp ordering is not set up yet. Please order at the counter.");
    const text =
      `Hello Ryometo! Order for ${$("#who").value || "a guest"}:\n` +
      items.map(([m, i]) => `${cart[i]} x ${m[0]}`).join("\n") +
      `\nTotal: $${total}`;
    window.open(
      `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener",
    );
  };
}
save();

/* Product cards, filters and search */
const card = (i) => {
  const [name, , price, pic, desc] = MENU[i];
  return `<article class="card"><button class="pic" data-view="${i}" aria-label="Details for ${name}"><img data-img="${pic}" alt="${name}" loading="lazy"></button><h3>${name}</h3><p>${desc}</p><p class="row"><span>$${price.toFixed(2)}</span><button class="btn" data-add="${i}">Add to order</button></p></article>`;
};
function list(el, ids) {
  el.innerHTML = ids.map(card).join("");
  photos(el);
}
if ($("#featured")) list($("#featured"), [2, 6, 10]);
if ($("#menu")) {
  let cat = "All";
  const draw = () => {
    const q = $("#search").value.trim().toLowerCase();
    const ids = MENU.map((_, i) => i).filter(
      (i) =>
        (cat === "All" || MENU[i][1] === cat) &&
        (MENU[i][0] + MENU[i][4]).toLowerCase().includes(q),
    );
    list($("#menu"), ids);
    $("#none").hidden = ids.length > 0;
    $$("#filters button").forEach((b) =>
      b.classList.toggle("on", b.textContent === cat),
    );
  };
  $("#filters").innerHTML = ["All", ...new Set(MENU.map((m) => m[1]))]
    .map((c) => `<button>${c}</button>`)
    .join("");
  $("#filters").onclick = (e) => {
    if (e.target.tagName === "BUTTON") {
      cat = e.target.textContent;
      draw();
    }
  };
  $("#search").oninput = draw;
  draw();
}

/* Clicks: add, details, quantity, order, lightbox */
let shot = 0;
function lightbox(n) {
  const all = $$(".shot img");
  shot = (n + all.length) % all.length;
  show(
    `<img src="${all[shot].src}" alt="${all[shot].alt}"><p class="row"><button class="btn" data-step="-1">Previous</button><span>${all[shot].alt}</span><button class="btn" data-step="1">Next</button></p>`,
  );
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const d = b.dataset;
  if (d.add) {
    cart[d.add] = (cart[d.add] || 0) + 1;
    save();
    order();
  }
  if (d.view) {
    const m = MENU[d.view];
    show(
      `<img data-img="${m[3]}" alt="${m[0]}"><h2>${m[0]}</h2><p>${m[4]}</p><p>$${m[2].toFixed(2)}. Ask our team about allergens.</p><button class="btn" data-add="${d.view}">Add to order</button>`,
    );
  }
  if (d.qty) {
    cart[d.i] += Number(d.qty);
    if (cart[d.i] < 1) delete cart[d.i];
    save();
    order();
  }
  if (d.cart !== undefined) order();
  if (d.step) lightbox(shot + Number(d.step));
  if (b.classList.contains("shot")) lightbox([...$$(".shot")].indexOf(b));
});

/* Navigation, back to top, slider, reveal */
photos(document);
$(".burger").onclick = (e) =>
  e.target.setAttribute("aria-expanded", $("nav").classList.toggle("open"));
addEventListener(
  "scroll",
  () => $(".top").classList.toggle("on", scrollY > 500),
  { passive: true },
);
$(".top").onclick = () => scrollTo({ top: 0 });
const slides = $$(".slide");
let s = 0;
if (slides.length) {
  slides[0].classList.add("on");
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
    setInterval(() => {
      slides[s].classList.remove("on");
      s = (s + 1) % slides.length;
      slides[s].classList.add("on");
    }, 5000);
}
const watch = new IntersectionObserver((list) =>
  list.forEach((x) => {
    if (x.isIntersecting) {
      x.target.classList.add("seen");
      watch.unobserve(x.target);
    }
  }),
);
$$(".reveal").forEach((e) => watch.observe(e));

/* Contact form */
const form = $("#contact");
if (form)
  form.onsubmit = (e) => {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(form));
    const errors = {
      name: v.name.trim().length < 2 ? "Enter your name." : "",
      email: /^\S+@\S+\.\S+$/.test(v.email)
        ? ""
        : "Enter a valid email address.",
      message:
        v.message.trim().length < 10 ? "Write at least 10 characters." : "",
    };
    for (const k in errors) $("#e-" + k).textContent = errors[k];
    if (Object.values(errors).some(Boolean))
      return ($("#status").textContent = "");
    if (!CONFIG.email.includes("@"))
      return ($("#status").textContent =
        "Demo form: your details are valid, but nothing was sent.");
    location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Website enquiry from " + v.name)}&body=${encodeURIComponent(v.message + "\n\n" + v.email)}`;
    $("#status").textContent =
      "Your email app should open. Press send there to finish.";
  };
