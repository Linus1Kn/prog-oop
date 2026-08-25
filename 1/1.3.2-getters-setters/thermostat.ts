export default class Themostat {

    private _temperature: number
    private _minTemperature: number
    private _maxTemperature: number

    constructor(temperature: number, minTemperature: number, maxTemperature : number) {
        this._temperature =     temperature;
        this._minTemperature =  minTemperature;
        this._maxTemperature =  maxTemperature;
    }

    get temperature(): number {
        return this._temperature;
    }

    set temperature(newTemp: number) {
        if (newTemp > this._maxTemperature) {console.log("Temperature was set above maximum"); return}
        if (newTemp < this._minTemperature) {console.log("Temperature was set below minimum"); return}
        this._temperature = newTemp
    }

    get minTemperature(): number {
        return this._minTemperature;
    }

    get maxTemperature(): number {
        return this._maxTemperature;
    }
}