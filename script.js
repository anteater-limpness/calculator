const STYKKE = document.getElementById("stykke");
const ENTER = document.getElementById("enter");
const SVAR = document.getElementById("svar");

let gyldig = true // false hvis folk prøver å dele på null, det er tull!


////////////////////
// REGNER UT STYKKET - FUNKSJON
////////////////////
function regnUt(verdi){
    let delerAvStykket = [] // her skal alle tall og regneoperasjoner ligge hver for seg


    ////////////////////
    // FINN ALLE REGNEOPERASJONER I STYKKET
    ////////////////////
    for (let i = 0; i < verdi.length; i++)  {
        let char = verdi[i]
        let forrigeChar = verdi[i - 1]

        if (char == "+"){ // pluss
            if (forrigeChar == "*" || forrigeChar == "/" || forrigeChar == "^"){  // sjekker om pluss kommer etter *, /, eller ^
                continue

            } else {
                delerAvStykket[i] = "+"
            }


        } else if (char == "-"){ // minus
            if (forrigeChar == "*" || forrigeChar == "/" || forrigeChar == "^" || forrigeChar == undefined){ // sjekker om minus kommer etter *, /, eller ^
                continue

            } else {
                delerAvStykket[i] = "-"
            }


        } else if (char == "*"){ // ganging
            delerAvStykket[i] = "*"

        } else if (char == "/"){ // deling
            delerAvStykket[i] = "/"

        } else if (char == "^"){ // potens
            delerAvStykket[i] = "^"
        }
      }


      ////////////////////
      // FINN ALLE TALL I STYKKET
      ////////////////////
      let sistePosisjon = 0

      for (let i = 0; i < delerAvStykket.length; i++) {
        if (delerAvStykket[i] == undefined){
            continue

        } else {
            let tall = parseFloat(verdi.substring(sistePosisjon, i))
            delerAvStykket[sistePosisjon] = tall
            sistePosisjon = i + 1
        }
      }

      delerAvStykket[sistePosisjon] = parseFloat(verdi.substring(sistePosisjon, verdi.length))
      delerAvStykket = delerAvStykket.filter(x => x !== undefined)


      ////////////////////
      // POTENS
      ////////////////////
      for (let i = 1; i < delerAvStykket.length; i++) { 
        if (delerAvStykket[i] == "^"){
            delerAvStykket[i+1] = delerAvStykket[i-1] ** delerAvStykket[i+1]
            

            delerAvStykket[i-1] = undefined
            delerAvStykket[i] = undefined

        }
      }
      delerAvStykket = delerAvStykket.filter(x => x !== undefined)

      
      ////////////////////
      // GANGING OG DELING
      ////////////////////
      for (let i = 1; i < delerAvStykket.length; i++) { 
        if (delerAvStykket[i] == "*"){
            delerAvStykket[i+1] = delerAvStykket[i-1] * delerAvStykket[i+1]

            delerAvStykket[i-1] = undefined
            delerAvStykket[i] = undefined

        } else if (delerAvStykket[i] == "/"){
            if (delerAvStykket[i+1] != 0){
                delerAvStykket[i+1] = delerAvStykket[i-1] / delerAvStykket[i+1]
                

                delerAvStykket[i-1] = undefined
                delerAvStykket[i] = undefined
            } else {
                gyldig = false
                break
            }
        }
      }
      delerAvStykket = delerAvStykket.filter(x => x !== undefined)


      ////////////////////
      // MINUS OG PLUSS
      ////////////////////
      while (delerAvStykket.length > 1){
        if (delerAvStykket[1] == "+"){
            delerAvStykket[0] = delerAvStykket[0] + delerAvStykket[2]

        } else if (delerAvStykket[1] == "-"){
            delerAvStykket[0] = delerAvStykket[0] - delerAvStykket[2]
        }

        delerAvStykket[1] = undefined
        delerAvStykket[2] = undefined
        delerAvStykket = delerAvStykket.filter(x => x !== undefined)
      }
      return delerAvStykket[0]
}


////////////////////
// NÅR BRUKEREN TRYKKER PÅ ENTER - FUNKSJON
////////////////////
ENTER.addEventListener("click", enterTrykk);
STYKKE.addEventListener('keydown', (event) => {
    if (event.key == "Enter") {
      enterTrykk()
     
    }
  });

function enterTrykk(){
    let stykket = "(" + STYKKE.value + ")"
    

    ////////////////////
    // ERSTATT ULIKE TING
    ////////////////////
    stykket = stykket.replaceAll(",", ".") // gjør det mulig å bruke komma
    stykket = stykket.replaceAll("e", "("+(Math.E).toString()+")") // euler
    stykket = stykket.replaceAll("π", "("+(Math.PI).toString()+")") // pi

    for (let i = stykket.length - 1; i >= 0; i--){ // ERSTATT SQRT(X) MED X^(1/2)
        if (stykket[i] == "("){
            for (let p = i; p < stykket.length; p++){
                if (stykket[p] == ")" && stykket.substring(i-4, i) == "sqrt"){
                    stykket = stykket.substring(0, i-4) + stykket.substring(i, p+1) + "^(1/2)" + stykket.substring(p+1, stykket.length)
                    break
                }   
            }
        }
    }

    ////////////////////    
    // DELER OPP STYKKET I PARENTESER
    ////////////////////
    for (let i = stykket.length - 1; i >= 0; i--){ // legger til * foran parenteser (implied multiplication)
        if (stykket[i] == "(" && (isNaN(parseFloat(stykket[i-1])) == false || stykket[i-1] == ")")){
            stykket = stykket.substring(0, i) + "*" + stykket.substring(i, stykket.length)

        } else if (stykket[i] == ")" && isNaN(parseFloat(stykket[i+1])) == false) { // legger til * etter parenteser
            stykket = stykket.substring(0, i+1) + "*" + stykket.substring(i+1, stykket.length)
        }
    }

    // deler faktisk opp stykket og regner parentesene hver for seg
    for (let i = stykket.length - 1; i >= 0; i--){
        if (stykket[i] == "("){
            for (let p = i; p < stykket.length; p++){
                if (stykket[p] == ")"){
                    let parentes = stykket.substring(i+1, p)

                    stykket = stykket.substring(0, i) + regnUt(parentes).toString() + stykket.substring(p+1, stykket.length)
                    break
                }
            }
        }
    }


    ////////////////////
    // FJERNER ALLE EKSTRA PARENTESER OG REGNER UT UTEN
    ////////////////////
    stykket = stykket.replaceAll("(", "")
    stykket = stykket.replaceAll(")", "")
    stykket = regnUt(stykket)
    

    ////////////////////
    // VIS SVAR
    ////////////////////
    if (gyldig && isNaN(stykket) == false){
        // rund av til 6 desimaler
        SVAR.innerHTML = "Svar: " + (Math.round(stykket * 1000000) / 1000000).toString()
      } else {
        SVAR.innerHTML = "Svar: Ikke gyldig!"
        gyldig = true
      }
      
}