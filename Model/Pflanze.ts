export class Pflanze {
    private _Art: string;
    private _Wasserbedarf: number;
    private _Pflanzdatum: string;

    constructor(Art: string, Wasserbedarf: number, Pflanzdatum: string) {
        this._Art = Art;
        this._Wasserbedarf = Wasserbedarf;
        this._Pflanzdatum = Pflanzdatum;
    }
    get Art(): string { return this._Art; }
    set Art(value: string) { this._Art = value; }
    get Wasserbedarf(): number { return this._Wasserbedarf; }
    set Wasserbedarf(value: number) { this._Wasserbedarf = value; }
    get Pflanzdatum(): string { return this._Pflanzdatum; }
    set Pflanzdatum(value: string) { this._Pflanzdatum = value; }
}
