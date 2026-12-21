export class Bewaesserungsanlage {
    private _Kapazitaet: number;
    private _Zeitplan: number;
    private _Status: string;
    constructor(Kapazitaet: number, Zeitplan: number, Status: string) {
        this._Kapazitaet = Kapazitaet;
        this._Zeitplan = Zeitplan;
        this._Status = Status;
    }
    get Kapazitaet(): number { return this._Kapazitaet; }
    get Zeitplan(): number { return this._Zeitplan; }
    get Status(): string { return this._Status; }
    bewaessern() { this._Status = "Ein"; }
    stoppen() { this._Status = "Aus"; }
}
