import Robot from './Robot.js'


export default class FlyingRobot extends Robot {
    constructor(name, legs) {
        super(name, legs)
        this.canFly = true
    }

    sayHi() {
        // super.sayHi()
        console.log("%s reporting for duty!", this.name)
    }

    takeOff() {
        console.log('%s taking off.', this.name)
    }

    land() {
        console.log('%s landing, requesting clearance.', this.name)
    }
}