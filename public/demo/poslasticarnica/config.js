/* =========================================================
   CONFIG — jedini fajl koji se menja po klijentu.
   Sve ostalo (stranice, stil, logika) je isti šablon.
   ========================================================= */
window.CONFIG = {
  shop: {
    name: "Lenka",
    kind: "poslastičarnica",
    city: "Novi Sad",
    address: "Primer adresa 12, Novi Sad",
    phone: "021 555 0123",
    viber: "064 555 0123",
    instagram: "https://www.instagram.com/",
    maps: "https://www.google.com/maps/search/?api=1&query=Novi+Sad",
    hours: [["Ponedeljak", "zatvoreno"], ["Utorak – petak", "8–20"], ["Subota", "8–16"], ["Nedelja", "zatvoreno"]],
    since: 2011
  },
  order: {
    leadDays: 2,            // najranije za koliko dana
    horizonDays: 28,        // koliko dana unapred se prikazuje kalendar
    capacityPerDay: 6,      // max torti po danu
    closedWeekdays: [0, 1], // 0 = nedelja, 1 = ponedeljak
    deliveryFee: 400,
    deposit: { enabled: true, pct: 30 }, // kapara je opciona: enabled:false je isključuje
    currency: "din"
  },
  pricePerKg: 3400,
  flavors: [
    { id: "cv", name: "Čokolada i višnja", note: "tamni biskvit, višnje, ganaš", sponge: "#4a2620", cream: "#7a3e33", fruit: "#8e1b33" },
    { id: "pm", name: "Pistać i malina", note: "pistać krem, sveže maline", sponge: "#efe0b4", cream: "#b8cf86", fruit: "#d23a5c" },
    { id: "vj", name: "Vanila i jagoda", note: "burbon vanila, jagode", sponge: "#f4e4ba", cream: "#fff7ec", fruit: "#e04a5f" },
    { id: "pk", name: "Plazma i karamel", note: "plazma, slani karamel", sponge: "#d6ad74", cream: "#ecd0a2", fruit: "#a8652a" },
    { id: "bb", name: "Bela čokolada i borovnica", note: "bela čokolada, borovnice", sponge: "#f6eedd", cream: "#ffffff", fruit: "#4b4f9e" },
    { id: "lp", name: "Limun i lavanda", note: "limun krem, med, lavanda", sponge: "#f4e7a8", cream: "#fbf3d0", fruit: "#8f74c9" }
  ],
  sizes: [
    { p: 8, kg: 1.5, tiers: 1 }, { p: 12, kg: 2, tiers: 1 }, { p: 16, kg: 2.8, tiers: 2 },
    { p: 24, kg: 4, tiers: 2 }, { p: 35, kg: 5.5, tiers: 3 }
  ],
  decos: [
    { id: "kl", name: "Klasična", note: "krem rozete", price: 0 },
    { id: "cv", name: "Cveće", note: "šećerno cveće", price: 1500 },
    { id: "vo", name: "Sveže voće", note: "bobice i nana", price: 900 },
    { id: "ma", name: "Makaroni", note: "francuski makaroni", price: 1300 },
    { id: "de", name: "Dečija tema", note: "boje i zvezdice", price: 1200 },
    { id: "zl", name: "Zlatni listići", note: "jestivo zlato", price: 1600 }
  ],
  styles: [
    { id: "glaz", name: "Glazura", note: "sjajni preliv koji se sliva" },
    { id: "krem", name: "Krem", note: "glatki puter krem" },
    { id: "gola", name: "Gola torta", note: "vide se slojevi" }
  ],
  /* Torte u vitrini. Kad klijent pošalje fotografiju, dodaj photo: "img/ime.jpg" (4:3, oko 1200 px) i sajt prikazuje nju umesto ilustracije. */
  cakes: [
    { id: "vrt", name: "Malinov vrt", cat: "rodjendanske", flavor: "pm", style: "krem", deco: "cv", tiers: 1, frost: "#f6c9d4", top: "#d23a5c", text: "Pistać krem i maline, ukrašena šećernim ružama." },
    { id: "nocna", name: "Ponoćna višnja", cat: "klasicne", flavor: "cv", style: "glaz", deco: "vo", tiers: 1, frost: "#5a2a22", top: "#3a1410", text: "Tamna čokolada, višnje i sjajna ganaš glazura." },
    { id: "bela", name: "Bela bajka", cat: "svadbene", flavor: "bb", style: "krem", deco: "zl", tiers: 3, frost: "#f3ecf3", top: "#e3d6ea", text: "Tri sprata bele čokolade i borovnice, sa zlatnim listićima." },
    { id: "karamela", name: "Slana karamela", cat: "klasicne", flavor: "pk", style: "glaz", deco: "ma", tiers: 1, frost: "#ecd0a2", top: "#a8652a", text: "Plazma, slani karamel i makaroni od karamele." },
    { id: "zvezda", name: "Zvezdica", cat: "decije", flavor: "vj", style: "krem", deco: "de", tiers: 2, frost: "#cfe6f6", top: "#f2b93b", text: "Vanila i jagoda, boje i zvezdice za najmlađe." },
    { id: "jagodica", name: "Jagodica", cat: "decije", flavor: "vj", style: "gola", deco: "vo", tiers: 1, frost: "#fff7ec", top: "#e04a5f", text: "Gola torta sa vidljivim slojevima i svežim jagodama." },
    { id: "lavanda", name: "Lavandin med", cat: "svadbene", flavor: "lp", style: "gola", deco: "cv", tiers: 2, frost: "#fbf3d0", top: "#8f74c9", text: "Limun, med i lavanda, nežna gola torta u dva sprata." },
    { id: "pistac", name: "Zeleni pistać", cat: "rodjendanske", flavor: "pm", style: "glaz", deco: "ma", tiers: 1, frost: "#b8cf86", top: "#7fa24a", text: "Pistać glazura, maline i makaroni od pistaća." }
  ],
  categories: [
    { id: "sve", name: "Sve torte" }, { id: "rodjendanske", name: "Rođendanske" },
    { id: "decije", name: "Dečije" }, { id: "svadbene", name: "Svadbene" }, { id: "klasicne", name: "Klasične" }
  ]
};
