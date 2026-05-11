function limiter_angle (valeur: number) {
    if (valeur < angle_min) {
        return angle_min
    } else if (valeur > angle_max) {
        return angle_max
    } else {
        return valeur
    }
}
radio.onReceivedString(function (receivedString) {
    if (receivedString == "N") {
        mouv_secure(angle_neutre)
    }
    if (receivedString == "G") {
        mouv_secure(angle_grip)
    }
})
function mouv_secure (num: number) {
    angle = 0
    servos.P1.setAngle(angle)
}
radio.onReceivedValue(function (name, value) {
    if (name == "A") {
        mouv_secure(value)
    }
})
let angle_neutre = 0
let angle_grip = 0
let angle_max = 0
let angle_min = 0
let angle = 0
let radioGroup = 90
radio.setGroup(radioGroup)
angle = 90
angle_min = 65
angle_max = 125
angle_grip = 104
angle_neutre = 90
servos.P0.setRange(angle_min, angle_max)
servos.P1.setAngle(angle)
basic.forever(function () {
    basic.showString("" + (angle))
})
