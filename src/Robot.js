export default class Robot {
    constructor(name, legs) {
        this.name = name
        this.legs = legs
        //console.log('%s initialized.', this.name)
        this.sayHi()
    }

    sayHi() {
        console.log("Hello! I am %s!", this.name)
    }
}