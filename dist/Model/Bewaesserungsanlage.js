export class Bewaesserungsanlage {
    constructor(Kapazitaet, Zeitplan, Status) {
        this._Kapazitaet = Kapazitaet;
        this._Zeitplan = Zeitplan;
        this._Status = Status;
    }
    get Kapazitaet() { return this._Kapazitaet; }
    get Zeitplan() { return this._Zeitplan; }
    get Status() { return this._Status; }
    bewaessern() { this._Status = "Ein"; }
    stoppen() { this._Status = "Aus"; }
}
