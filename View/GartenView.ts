import { Garten } from "../Model/Garten.js";
import { Bewaesserungsanlage } from "../Model/Bewaesserungsanlage.js";
export class GartenView {
    zeigeGarten(garten: Garten) {
        const element = document.getElementById("gartenInfo");
        if (element) {
            element.textContent = "Fläche: " + garten.Flaeche + " m² | Lage: " + garten.Lage + " | Bodenart: " + garten.Bodenart;
        }
    }
    zeigePflanzen(garten: Garten, loeschen: (index: number) => void) {
        const liste = document.getElementById("pflanzenListe");
        if (!liste) return;
        liste.innerHTML = "";
        garten.Pflanzen.forEach((pflanze, index) => {
            const eintrag = document.createElement("li");
            eintrag.textContent = pflanze.Art + " | " + pflanze.Wasserbedarf + " Liter | " + pflanze.Pflanzdatum + " ";
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = "Löschen";
            button.addEventListener("click", () => loeschen(index));
            eintrag.appendChild(button);
            liste.appendChild(eintrag);
        });
    }
    zeigeAnlage(anlage: Bewaesserungsanlage) {
        const element = document.getElementById("anlageStatus");
        if (element) element.textContent = "Status: " + anlage.Status;
    }
}
