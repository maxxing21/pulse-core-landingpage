"use strict";

console.log("javascript.js is connected");

// Propdukt array-listen //
const watches = [
    {
        id:"graphite-black",
        name:"Graphite Black",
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
        id:"forest-green",
        name:"Forest Green",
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
        id:"titanium-grey",
        name:"Titanium Grey",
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
    const watchGalleries = document.querySelectorAll(".watch-gallery");

    // Produktinformation //
    const productTitle = document.querySelector(".product-title");
    const productPrice = document.querySelector(".product-price");

    // Specifikationer //
    const productSpecs = document.querySelector(".product-specs");
    const productSpecsExtra = document.querySelector(".product-specs-extra");

    // Toggle-knap //
    const specsToggle = document.querySelector(".product-specs-toggle");

    // VIS STANDARDPRIODUKTET //
const currentWatch = watches[0];

// OPDATER PRODUKTBILLEDERNE //
function updateGallery(watch) {
    for (let i = 0; i < watchGalleries.length; i++) {
        watchGalleries[i].classList.remove("active");
        if (watchGalleries[i].id === watch.id) {watchGalleries[i].classList.add("active");}
    }
}

// OPDATER PRODUKTSIDEN //
function updateProduct(watch) {

    // Opdater billeder //
     updateGallery(watch);

    // Opdater titel og pris //
    productTitle.innerHTML = watch.name;
    productPrice.innerHTML = watch.price;

    // De 3 første specifikationer //
    productSpecs.innerHTML = `
        <dt>Motivation</dt>
        <dd>${watch.motivation}</dd>

        <dt>Puls</dt>
        <dd>${watch.heartrate}</dd>

        <dt>Søvnkvalitet</dt>
        <dd>${watch.sleep}</dd>
    `;

    // De 4 sidste specifikationer //
    productSpecsExtra.innerHTML = `
        <dt>Batteri</dt>
        <dd>${watch.battery}</dd>

        <dt>Vandafvisning</dt>
        <dd>${watch.waterproof}</dd>

        <dt>Bluetooth</dt>
        <dd>${watch.bluetooth}</dd>

        <dt>Materiale</dt>
        <dd>${watch.material}</dd>
    `;
}

updateProduct(currentWatch);
    

// LAVER EVENTS FOR KNAPPER OG CLICKS //

for (let i = 0; i < colorButtons.length; i++) {

    colorButtons[i].addEventListener("click", function() {
        const watchId = colorButtons[i].dataset.watch;
        const selectedWatch = watches.find(function(watch){
            return watch.id === watchId;
        });
    
        if (selectedWatch){
            updateProduct(selectedWatch);
        }

    });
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

    // FINDER FEATURE-KORTENE //
    const cards = document.querySelectorAll(".feature-card");

    //Finder pilene//
    const nextButton = document.querySelector(".arrow-right");
    const prevButton = document.querySelector(".arrow-left");

    let currentIndex = 0;

    function showCard(currentIndex) {

  cards.forEach((card) => {
    card.classList.remove("active");
  });

  cards[currentIndex].classList.add("active");
}

nextButton.addEventListener("click", function() {
  currentIndex++;
  if(currentIndex === cards.length){
    currentIndex = 0;
    }

    showCard(currentIndex);
});

prevButton.addEventListener("click", function() {
  currentIndex--;
  if(currentIndex === cards.length){
    currentIndex = 0;
    }

    showCard(currentIndex);
});

