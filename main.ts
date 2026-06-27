input.onButtonPressed(Button.A, function () {
    ligado = 0
    music.stopAllSounds()
    basic.showIcon(IconNames.No)
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Yes)
    pins.digitalWritePin(DigitalPin.P0, 0)
    ligado += 1
})
let ligado = 0
ligado = 1
pins.digitalWritePin(DigitalPin.P0, 0)
basic.forever(function () {
    if (ligado == 1) {
        if (pins.digitalReadPin(DigitalPin.P0) == 1) {
            basic.showIcon(IconNames.Silly)
            music.ringTone(262)
        } else {
            basic.showIcon(IconNames.Happy)
            music.stopAllSounds()
        }
    }
})
