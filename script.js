const cats = [
  { name: "Billy", age: 3, isAdopted: false,
    picture: "https://placecats.com/300/300" },
  { name: "Lucky", age: 1, isAdopted: false,
    picture: "https://placecats.com/300/301" },
  { name: "Symba", age: 4, isAdopted: false,
    picture: "https://placecats.com/300/302" },
  { name: "Léo", age: 2, isAdopted: false,
    picture: "https://placecats.com/300/303" },
  { name: "Milo", age: 1, isAdopted: false,
    picture: "https://placecats.com/300/304" },
  { name: "Charly", age: 6, isAdopted: false,
    picture: "https://placecats.com/300/305" },
];

// Écris ton code sous cette ligne

// PARTIE 1 // ETAPE 1
console.log(`${cats.length} chats à adopter`);

// ETAPE 2
const cardsContainer = document.querySelector(".cards");
const adoptedCount = document.querySelector("#adopted-count");

// PARTIE B // ETAPE 3
function createCard(cat) {
  const card = document.createElement("figure");
  card.classList.add("card");

  // ETAPE 4
  const cardImg = document.createElement("img");
  cardImg.classList.add("card-img");
  cardImg.src = cat.picture;
  cardImg.alt = cat.name;
  card.appendChild(cardImg);

  const cardBody = document.createElement("figcaption");
  cardBody.classList.add("card-body");
  card.appendChild(cardBody);

  const cardTitle = document.createElement("h2");
  cardTitle.classList.add("card-title");
  cardTitle.textContent = cat.name;
  cardBody.appendChild(cardTitle);

  const cardAge = document.createElement("p");
  cardAge.classList.add("card-age"); 
  const unit = cat.age > 1 ? "ans" : "an";
  cardAge.textContent = `${cat.age} ${unit}`;
  cardBody.appendChild(cardAge);
  // ETAPE 4 - ne pas oublier de la stocker dans la carte sinon elle ne marche pas

  // ETAPE 5
  const cardButton = document.createElement("button");
  cardButton.classList.add("card-button");
  cardButton.textContent = "Adopter";
  cardBody.appendChild(cardButton);
  // ETAPE 5

  return card;
}

// ETAPE 6
cats.forEach((cat) => {
  cardsContainer.appendChild(createCard(cat));
});

// PARTIE C // ETAPE 7








