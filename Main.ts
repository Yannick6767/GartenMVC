import { Garten } from "./Model/Garten.js";
import { Pflanze } from "./Model/Pflanze.js";
import { Bewaesserungsanlage } from "./Model/Bewaesserungsanlage.js";
import { GartenView } from "./View/GartenView.js";
import { GartenController } from "./Controller/GartenController.js";

const garten = new Garten(50, "Süd", "Erde");
garten.addPflanze(new Pflanze("Rose", 5, "20.11.2026"));
const anlage = new Bewaesserungsanlage(100, 8, "Aus");
const view = new GartenView();
const controller = new GartenController(garten, anlage, view);

document.getElementById("hinzufuegen")?.addEventListener("click", () => {
    const art = (document.getElementById("art") as HTMLInputElement).value;
    const wasserEingabe = (document.getElementById("wasser") as HTMLInputElement).value;
    const wasser = Number(wasserEingabe);
    const datum = (document.getElementById("datum") as HTMLInputElement).value;
    if (art.trim() === "" || wasserEingabe.trim() === "" || !Number.isFinite(wasser) || wasser <= 0 || datum === "") {
        alert("Bitte alle Felder richtig ausfüllen!");
        return;
    }
    controller.pflanzeHinzufuegen(art, wasser, datum);
});
document.getElementById("starten")?.addEventListener("click", () => controller.bewaesserungStarten());
document.getElementById("stoppen")?.addEventListener("click", () => controller.bewaesserungStoppen());
