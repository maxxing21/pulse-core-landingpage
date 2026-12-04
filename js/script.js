"use strict";

console.log("javascript.js is connected");

// Propdukt array-listen //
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

//FINDER HTML-ELEMENTERNE//

    // Knapperne med farver //
    const colorButtons = document.querySelectorAll(".color-btn");

    //Knapperne med farver//
    const productSlides = document.querySelectorAll(".product-slide");

    // Produktinformation //
    const productTitle = document.querySelector(".product-title");
    const productPrice = document.querySelector(".product-price");

    // Specifikationer //
    const productSpecs = document.querySelector(".product-specs");
    const productSpecsExtra = document.querySelector(".product-specs-extra");

    // Toggle-knap //
    const specsToggle = document.querySelector(".product-specs-toggle");


// UPDATER PRODUKTBILLEDERNE //
function updateGallery(watch) {
    for (let i = 0; i < productSlides.length; i++) {
        productSlides[i].src = `img/${i + 1}-${watch.folder}.png`;
    }
}


// OPDATER PRODUKTSPECIFIKATIONERNE//

    // De 3 første specifikationer //
    productSpecs.innerHTML = `
        <dt>Motivation</dt>
        <dd>${currentWatch.motivation}</dd>

        <dt>Puls</dt>
        <dd>${currentWatch.heartrate}</dd>

        <dt>Søvnkvalitet</dt>
        <dd>${currentWatch.sleep}</dd>
    `;

    // De 4 sidste specifikationer //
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


// OPDATER PRODUKTSIDEN //
function updateProduct(watch) {

    // Opdater billeder //
     updateGallery(watch);

    // Opdater titel og pris //
    productTitle.innerHTML = watch.name;
    productPrice.innerHTML = watch.price;

    // Opdater specifikationer //
    updateSpecs(watch);
}


// VIS STANDARDPRIODUKTET //

const currentWatch = watches[0];
updateProduct(currentWatch);


// LAVER EVENTS FOR KNAPPER OG CLICKS //

for (let i = 0; i < colorButtons.length; i++) {

    colorButtons[i].addEventListener("click", function() {
        const watchIndex = Number(colorButtons[i].dataset.watch);
        const selectedWatch = watches[watchIndex];

        updateProduct(currentWatch);
    }
    );
}
    // Event for Toggle og ekstra specifikaitoner //
        specsToggle.addEventListener("click", function() {
        if (productSpecsExtra.hidden === true){
            productSpecsExtra.hidden = false;
        } else {
            productSpecsExtra.hidden = true;
        }
        }
    );