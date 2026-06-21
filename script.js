

const marqueeItems = [
  "Swiss Mechanical Movement",
  "Certified Chronometer",
  "In-house Calibre",
  "Hand-finished",
  "5-day Power Reserve",
  "Sapphire Crystal",
  "300m Water Resistance"
];
  
  const marqueeInner = document.getElementById("marqueeInner");

marqueeItems.forEach(item => {
  marqueeInner.innerHTML += `<span>• ${item}</span>`;
});



 const watches = [
  {
    name: "Référence 1887",
    collection: "Classique",
    price: "CHF 18,500",
    img: "./public/sonata.jpg"
  },
  {
    name: "Flyback Split",
    collection: "Chronos",
    price: "CHF 32,000",
    img: "./public/boat.jpg"
  },
  {
    name: "Annual Calendar",
    collection: "Perpetuelle",
    price: "CHF 58,000",
    img: "./public/watch2.jpg"
  },
  {
    name: "Profondeur 300",
    collection: "Submariner",
    price: "CHF 24,500",
    img: "./public/watch1.jpg"
  },
  {
    name: "Voltige",
    collection: "Tourbillon",
    price: "CHF 145,000",
    img: "./public/plate.jpg"
  },
  {
    name: "Petite Seconde",
    collection: "Classique",
    price: "CHF 12,800",
    img: "./public/gurl.jpg"
  }
];




const watchGrid = document.getElementById("watchGrid");

watches.forEach(watch => {
  watchGrid.innerHTML += `
    <div class="watch-card">
      <img src="${watch.img}" alt="${watch.name}">
      <h3>${watch.name}</h3>
      <p>${watch.collection}</p>
      <p>${watch.price}</p>
      <button>Details</button>
    </div>
  `;
});

