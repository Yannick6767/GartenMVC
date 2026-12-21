export class Pflanze {
    constructor(Art, Wasserbedarf, Pflanzdatum) {
        this._Art = Art;
        this._Wasserbedarf = Wasserbedarf;
        this._Pflanzdatum = Pflanzdatum;
    }
    get Art() { return this._Art; }
    set Art(value) { this._Art = value; }
    get Wasserbedarf() { return this._Wasserbedarf; }
    set Wasserbedarf(value) { this._Wasserbedarf = value; }
    get Pflanzdatum() { return this._Pflanzdatum; }
    set Pflanzdatum(value) { this._Pflanzdatum = value; }
}
