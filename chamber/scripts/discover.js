
import places from "../data/discover.mjs";

const container = document.querySelector("#discover-container");
const visitorMessage = document.querySelector("#visitor-message");

const lastVisit = localStorage.getItem("lastVisit");
const currentVisit = Date.now();

places.forEach((place, index) => {
    const card = document.createElement("article");
    card.classList.add("discover-card", `card-${index + 1}`);

    const title = document.createElement("h2");
    title.textContent = place.name;

    const figure = document.createElement("figure");

    const image = document.createElement("img");
    image.src = `./images/${place.image}`;
    image.alt = place.name;
    image.loading = "lazy";
    image.width = 300;
    image.height = 200;

    figure.appendChild(image);

    const address = document.createElement("address");
    address.textContent = place.address;

    const description = document.createElement("p");
    description.textContent = place.description;

    const button = document.createElement("button");
    button.textContent = "Learn More";
    button.type = "button";

    button.addEventListener("click", () => {
        const search = encodeURIComponent(`${place.name}, ${place.address}`);
        window.open(
            `https://www.google.com/maps/search/?api=1&query=${search}`,
            "_blank",
            "noopener,noreferrer"
        );
    });

    card.appendChild(title);
    card.appendChild(figure);
    card.appendChild(address);
    card.appendChild(description);
    card.appendChild(button);

    container.appendChild(card);
});




if (lastVisit === null) {
    visitorMessage.textContent = "Welcome! Let us know if you have any questions about Florianopolis.";
} else {
    const difference = currentVisit - Number(lastVisit);
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));

    if (difference < 86400000) {
        visitorMessage.textContent = "Back so soon! Awesome!";
    } else if (days === 1) {
        visitorMessage.textContent = "You last visited 1 day ago.";
    } else {
        visitorMessage.textContent = `You last visited ${days} days ago.`;
    }
}

localStorage.setItem("lastVisit", currentVisit);
