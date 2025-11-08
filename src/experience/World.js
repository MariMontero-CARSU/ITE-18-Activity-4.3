import * as THREE from 'three'
import Experience from "./Experience"
import Environment from './world/Environment'
import Floor from './world/Floor.js'


export default class World {
    constructor() {
        this.experience = new Experience()
        this.scene = this.experience.scene
        this.resources = this.experience.resources

        // Wait for resources
        this.resources.on('ready', () => {
            // Setup
            this.floor = new Floor()
            this.environment = new Environment()
        })

        // Test Mesh
        const testMesh = new THREE.Mesh(
            new THREE.BoxGeometry(),
            new THREE.MeshStandardMaterial()
        )

        //this.scene.add(testMesh)
    }
}
