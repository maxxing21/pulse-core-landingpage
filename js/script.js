"use strict";

console.log("javascript.js is connected");

const watches = [
    {
        name:"Graphite Black",
        folder: "graphite-black",
        price:"1.299 kr.",
        motivation:"Daglige mål dag for dag og kan opsummeres som ugentlig overblik over proces",
        heartrate:"Pulszoner under hård træning",
        sleep:"Ud fra søvnkvalitet rådgive hvornår på dagen, man er mest effektiv",
        battery: "10 dages batteritid, oplade ved USB-C dock",
        waterproof:"5 ATM, bedst til regn, bad og svømning",
        bluetooth:"Bluetooth 5.3",
        material:"Sort aluminumsskive m. udskiftelig sort silkone rem"
    },

    {
        name:"Forest Green",
        folder:"forest-green",
        price:"1.299 kr.",
        motivation:"Ugentlig mål og udfordringer for at vedligeholde motivationen",
        heartrate:"Fokus på puls under løft, omgange og pauser",
        sleep:"Restitution kontra træning i et uge overblik",
        battery: "10 dages batteritid, oplade ved USB-C dock",
        waterproof:"5 ATM, bedst til vandsport, bad og svømning",
        bluetooth:"Bluetooth 5.3",
        material:"Grøn aluminumsskive m. udskiftelig grøn silkone rem"
    },

    {
        name:"Titanium Grey",
        folder:"titanium-grey",
        price:"1.299 kr.",
        motivation:"Fokus på daglige vaner, reminders til søvn, og reminder til daglig aktivitet",
        heartrate:"Hvilepuls, og nok restitution til næste træning",
        sleep:"Søvnkvalitet og reminder til hvornår man bør slappe af",
        battery: "10 dages batteritid, oplade ved USB-C dock",
        waterproof:"5 ATM, bedst til svømning, vandsport og dykning",
        bluetooth:"Bluetooth 5.3",
        material:"Grå aluminumsskive m. udskiftelig grå silkone rem"
    },
];

//Finder HTML-elementerne//
const currentWatch = watches[0];

for (let i = 0; i < colorButtons.length; i++) {
    colorButtons[i].addEventListener("click", function() {
        const watchIndex = Number(colorButtons[i].dataset.watch);
        const selectedWatch = watches[watchIndex];

        updateProduct(selectedWatch);
    });
}

function updateGallery(watch) {
    for (let i = 0; i < productSlides.length; i++) {
        productSlides[i].src = `img/${i + 1}-${watch.folder}.png`;
    }
}

updateProduct(selectedWatch);

function updateProduct(watch) {
    updateGallery(watch);

    productTitle.innerHTML = watch.name;
    productPrice.innerHTML = watch.price;
}

const productTitle = document.querySelector(".product-title");
const productPrice = document.querySelector(".product-price");

console.log(productTitle);
console.log(productPrice);
console.log(currentWatch);

const productSpecs = document.querySelector(".product-specs");
productSpecs.innerHTML = `
    <dt>Motivation</dt>
    <dd>${currentWatch.motivation}</dd>

    <dt>Puls</dt>
    <dd>${currentWatch.heartrate}</dd>

    <dt>Søvnkvalitet</dt>
    <dd>${currentWatch.sleep}</dd>
`;

const productSpecsExtra = document.querySelector(".product-specs-extra");
productSpecsExtra.innerHTML = `
    <dt>Batteri</dt>
    <dd>${currentWatch.battery}</dd>

    <dt>Vandafvisning</dt>
    <dd>${currentWatch.waterproof}</dd>

    <dt>Bluetooth</dt>
    <dd>${currentWatch.bluetooth}</dd>

    <dt>Materiale</dt>
    <dd>${currentWatch.material}</dd>
`;


const specsToggle = document.querySelector(".product-specs-toggle");
specsToggle.addEventListener("click", function() {
    if (productSpecsExtra.hidden === true){
        productSpecsExtra.hidden = false;
    } else {
        productSpecsExtra.hidden = true;
    }
});
