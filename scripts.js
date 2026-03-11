let Tradutor = document.querySelector(".caixa_menor")
let TraducaoTexto = document.querySelector(".tradução")
let idioma = document.querySelector(".idioma")

async function traduzir() {


    let endereco = "https://api.mymemory.translated.net/get?q="
        + Tradutor.value
        + "&langpair=pt-Br|" +
        idioma.value


    let resposta = await fetch(endereco)
    let dados = await resposta.json()
    TraducaoTexto.textContent = dados.responseData.translatedText
    console.log(dados)
}

function ouvirVoz() {
    let SpeechRecognition = window.webkitSpeechRecognition || window.webkitSpeechRecognition

    let recb = new SpeechRecognition()

    recb.lang = "pt-Br"

    recb.onresult = (ev) => {
        let texto = ev.results[0][0].transcript
        Tradutor.value = texto.value
        traduzir()
        
    }

    recb.onerror = (err) => {
        console.log("Erro na voz:", err)
    }

    recb.start()
}

