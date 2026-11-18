const products = [
    {
        title: "Duster",
        price: "Rs. 200",
        rating: 4.5,
    },
    {
        title: "Marker",
        price: "Rs. 70",
        rating: 4.1,
    },
    {
        title: "HDMI Connector",
        price: "Rs. 900",
        rating: 4.0,
    },
];

const newText1 = document.createElement("p");
newText1.className = "card";
newText1.innerText = `${products[0].title} is available for ${products[0].price}`;

const newText2 = document.createElement("p");
newText2.className = "card";
newText2.innerText = `${products[1].title} is available for ${products[1].price}`;

const newText3 = document.createElement("p");
newText3.className = "card";
newText3.innerText = `${products[2].title} is available for ${products[2].price}`;

const parent = document.getElementById(".card");
parent.appendChild(newText1);
parent.appendChild(newText2);
parent.appendChild(newText3);
