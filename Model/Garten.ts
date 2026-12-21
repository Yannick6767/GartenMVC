import { Pflanze } from "./Pflanze.js";
export class Garten {
    private _Flaeche: number;
    private _Lage: string;
    private _Bodenart: string;
    private _Pflanzen: Pflanze[] = [];
    constructor(Flaeche: number, Lage: string, Bodenart: string) {
        this._Flaeche = Flaeche;
        this._Lage = Lage;
        this._Bodenart = Bodenart;
    }
    get Flaeche(): number { return this._Flaeche; }
    get Lage(): string { return this._Lage; }
    get Bodenart(): string { return this._Bodenart; }
    get Pflanzen(): Pflanze[] { return this._Pflanzen; }
    addPflanze(pflanze: Pflanze) { this._Pflanzen.push(pflanze); }
    deletePflanze(index: number) { this._Pflanzen.splice(index, 1); }
}
