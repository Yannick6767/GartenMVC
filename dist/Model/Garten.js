export class Garten {
    constructor(Flaeche, Lage, Bodenart) {
        this._Pflanzen = [];
        this._Flaeche = Flaeche;
        this._Lage = Lage;
        this._Bodenart = Bodenart;
    }
    get Flaeche() { return this._Flaeche; }
    get Lage() { return this._Lage; }
    get Bodenart() { return this._Bodenart; }
    get Pflanzen() { return this._Pflanzen; }
    addPflanze(pflanze) { this._Pflanzen.push(pflanze); }
    deletePflanze(index) { this._Pflanzen.splice(index, 1); }
}
