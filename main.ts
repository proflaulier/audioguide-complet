radio.onReceivedString(function (receivedString) {
    if (receivedString == "alerte") {
        basic.showString("1")
        makerbit.playMp3TrackFromFolder(1, 1, Mp3Repeat.No)
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    radio.sendString("control")
    basic.pause(500)
})
basic.showIcon(IconNames.Heart)
radio.setGroup(1)
MFRC522.Init()
makerbit.setMp3Volume(20)
makerbit.connectSerialMp3(DigitalPin.P0, DigitalPin.P1)
basic.forever(function () {
    basic.pause(100)
    if (input.buttonIsPressed(Button.A)) {
        basic.showString("1")
        makerbit.playMp3TrackFromFolder(1, 1, Mp3Repeat.No)
    }
    if (input.buttonIsPressed(Button.B)) {
        basic.showString("2")
        makerbit.playMp3TrackFromFolder(2, 1, Mp3Repeat.No)
    }
})
