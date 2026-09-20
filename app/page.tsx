import React from "react";
import MainBox from "../components/mainbox";
import Gallery2 from "@/components/armoryGallery";

const App: React.FC = () => {
const community2025Stickers = [
    "/sticker/sticker/Sticker . Neon MVP (Lenticular).webp",
    "/sticker/sticker/Sticker . BullHit (Lenticular).webp",
    "/sticker/sticker/Sticker . Digi-Strike (Lenticular).webp",

    "/sticker/sticker/Sticker . Good As New (Foil).webp",
    "/sticker/sticker/Sticker . Hands Off (Foil).webp",
    "/sticker/sticker/Sticker . Eyes In The Sky (Foil).webp",
    "/sticker/sticker/Sticker . Ain't A Rental (Foil).webp",
    "/sticker/sticker/Sticker . King Crasswater (Foil).webp",
    "/sticker/sticker/Sticker . Queen Ava (Foil).webp",

    "/sticker/sticker/Sticker . Chrome Dome (Holo).webp",
    "/sticker/sticker/Sticker . Cutie (Holo).webp",
    "/sticker/sticker/Sticker . Froggles (Holo).webp",
    "/sticker/sticker/Sticker . Evidence (Holo).webp",
    "/sticker/sticker/Sticker . Bomb Planted (Holo).webp",

    "/sticker/sticker/Sticker . CT Tracks (Glitter).webp",
    "/sticker/sticker/Sticker . T Tracks (Glitter).webp",
    "/sticker/sticker/Sticker . Overloaded (Glitter).webp",

    "/sticker/sticker/Sticker . Eyes of Farlow.webp",
    "/sticker/sticker/Sticker . Vice Cursor.webp",
    "/sticker/sticker/Sticker . Cubix Connexion.webp",
    "/sticker/sticker/Sticker . Gloves On.webp",
    "/sticker/sticker/Sticker . Pop Pup.webp",
    "/sticker/sticker/Sticker . Sent With Love.webp",
    "/sticker/sticker/Sticker . Candy Apples.webp",
    "/sticker/sticker/Sticker . Fade Mangos.webp",
    "/sticker/sticker/Sticker . Lock In.webp",
    "/sticker/sticker/Sticker . Mimicapsule.webp",
    "/sticker/sticker/Sticker . POTS.webp",
    "/sticker/sticker/Sticker . Skelly Stabby.webp",
];

const fruitsAndVeggiesStickers = [
    "/sticker/sticker/Sticker . Pineapple On Pizza (Lenticular).webp",
    "/sticker/sticker/Sticker . Pepper Gauge (Lenticular).webp",

    "/sticker/sticker/Sticker . Dragon Fruit (Foil).webp",
    "/sticker/sticker/Sticker . Fruit Fly (Foil).webp",
    "/sticker/sticker/Sticker . Bananart (Foil).webp",
    "/sticker/sticker/Sticker . B-A-N-A-N-A-S (Foil).webp",
    "/sticker/sticker/Sticker . Early Bird (Foil).webp",

    "/sticker/sticker/Sticker . Hot Pepper (Holo).webp",
    "/sticker/sticker/Sticker . Juice Box (Holo).webp",
    "/sticker/sticker/Sticker . Knife Streak (Holo).webp",
    "/sticker/sticker/Sticker . From The Vine (Holo).webp",
    "/sticker/sticker/Sticker . Ultra Fruity (Holo).webp",
    "/sticker/sticker/Sticker . Quality Control (Holo).webp",

    "/sticker/sticker/Sticker . Aceberry (Glitter).webp",
    "/sticker/sticker/Sticker . Apple A Day (Glitter).webp",

    "/sticker/sticker/Sticker . Agent Kucumber.webp",
    "/sticker/sticker/Sticker . Lemin.webp",
    "/sticker/sticker/Sticker . Cry Baby.webp",
    "/sticker/sticker/Sticker . Heckler.webp",
    "/sticker/sticker/Sticker . B'nana Strike.webp",
    "/sticker/sticker/Sticker . Box Logo.webp",
    "/sticker/sticker/Sticker . Fresh Cut.webp",
    "/sticker/sticker/Sticker . From The Source.webp",
    "/sticker/sticker/Sticker . Peekle.webp",
    "/sticker/sticker/Sticker . Pungent Comms.webp",
    "/sticker/sticker/Sticker . Radish K.webp",
    "/sticker/sticker/Sticker . Scratch N' Whiff.webp",
];

const autoRacingStickers = [
    "/sticker/sticker/Sticker . Burnout (Lenticular).webp",
    "/sticker/sticker/Sticker . Digital Dashboard (Lenticular).webp",
    "/sticker/sticker/Sticker . Handheld (Lenticular).webp",
    "/sticker/sticker/Sticker . NITRO! (Lenticular).webp",

    "/sticker/sticker/Sticker . Born To Peek (Foil).webp",
    "/sticker/sticker/Sticker . Eco Mode (Foil).webp",
    "/sticker/sticker/Sticker . Lucky Charms (Foil).webp",
    "/sticker/sticker/Sticker . Sniper Ahead (Foil).webp",
    "/sticker/sticker/Sticker . Turbo Peek (Foil).webp",

    "/sticker/sticker/Sticker . Cone Zone (Holo).webp",
    "/sticker/sticker/Sticker . Engine Start (Holo).webp",
    "/sticker/sticker/Sticker . First Lap (Holo).webp",
    "/sticker/sticker/Sticker . Neo-Hold (Holo).webp",
    "/sticker/sticker/Sticker . Neo-Rush (Holo).webp",
    "/sticker/sticker/Sticker . Safety First (Holo).webp",

    "/sticker/sticker/Sticker . Blaze Breeze.webp",
    "/sticker/sticker/Sticker . Bomb On Board.webp",
    "/sticker/sticker/Sticker . Boreal Blast.webp",
    "/sticker/sticker/Sticker . Bunnyhop Hydraulics.webp",
    "/sticker/sticker/Sticker . Checkered Kukri.webp",
    "/sticker/sticker/Sticker . Defusal Sprint.webp",
    "/sticker/sticker/Sticker . Killometer.webp",
    "/sticker/sticker/Sticker . Please Be Patient.webp",
    "/sticker/sticker/Sticker . Roentgen Raceclub.webp",
    "/sticker/sticker/Sticker . Run Boost Lift Kits.webp",
    "/sticker/sticker/Sticker . Safari Shine.webp",
    "/sticker/sticker/Sticker . Sand Dune Baja Tour.webp",
    "/sticker/sticker/Sticker . W Performance Tires.webp",
];

const armorycases = [
  "/weaponcase/Fever Case.webp"
];

    return (
        <div>
            <MainBox
                content={
                    <Gallery2
                        images1={armorycases}
                        images2={community2025Stickers}
                        images3={fruitsAndVeggiesStickers}
                        images4={autoRacingStickers}
                    />
                }
                topcontent={
                    <img
                        className="max-w-full max-h-full w-auto h-auto object-contain"
                        src="image/armory page.webp"
                        alt="Armory"
                    />
                }
            />
        </div>
    );
};

export default App;
