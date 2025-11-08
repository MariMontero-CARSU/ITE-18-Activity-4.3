import Sizes from '../utils/Sizes.js'
import Time from '../utils/Time.js'
import * as THREE from 'three'
import Camera from './Camera.js'
import Renderer from './Renderer.js'
import World from './World.js'
import Environment from './world/Environment.js'
import Resources from '../utils/Resources.js'
import sources from './Sources.js'


let instance = null


export default class Experience {
    constructor (canvas) {
        window.experience = this // grants global access
        
        // Singleton
        if (instance) {
            return instance
        }
        instance = this

        // Options
        this.canvas = canvas
        
        // Setup
        this.sizes = new Sizes()
        this.time = new Time()
        this.scene = new THREE.Scene()
        this.resources = new Resources(sources)
        this.camera = new Camera()
        this.renderer = new Renderer()
        this.world = new World()
        //this.environment = new Environment()

        // console.log(this.sizes.width)
        // console.log(this.sizes.height)
        // console.log(this.sizes.pixelRatio)

        // Time tick event
        this.time.on("tick", () => {
            this.update()
        })

        // Resize event
        this.sizes.on("resize", () => {
            this.resize()
            console.log('Resize event triggered')
        })

        console.log('Experience loaded.')
    }

    
    update() {
        this.camera.update()
        this.renderer.update()
    }


    resize() {
        this.camera.resize()
        this.renderer.resize()    
    }
}