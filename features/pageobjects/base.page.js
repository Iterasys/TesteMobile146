module.exports = class BasePage {
    async arrasta_para_cima(rolagem){
        const Start_Y = 1850
        const End_Y = 100
        const X_Coord = 500

        for (let tela = 0; tela < rolagem; tela++) {
            await driver.performActions([
                {
                    type: 'pointer',
                    id: 'finger1',
                    parameters: { pointerType : 'touch'},
                    actions: [
                       { type: 'pointerMove', duration: 0, x: X_Coord, y: Start_Y }, // inicio
                       { type: 'pointerDown', button: 0},                         // pressiona
                       { type: 'pause', duration: 500 },                          // pausa
                       { type: 'pointerMove', duration: 1000, x: X_Coord, y: End_Y}, // move
                       { type: 'pointerUp', button: 0}                            // solta
                    ]
                }
            ])
            await driver.pause(2000) //pausa preventiva
        }
    }

}