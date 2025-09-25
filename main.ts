input.onButtonEvent(Button.A, input.buttonEventClick(), function () {
    leute += 1
    basic.showNumber(leute)
})
input.onButtonEvent(Button.B, input.buttonEventClick(), function () {
    leute += -1
    basic.showNumber(leute)
})
let leute = 0
basic.setLedColors(0x00ff00, 0x00ff00, 0x00ff00)
leute = 0
