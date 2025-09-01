const btn = document.getElementById("btn")

const name = document.getElementById("nomeContato")
const email = document.getElementById("email")
const msg = document.getElementById("msg")

btn.addEventListener("click", () => {
    let wcompr = window.open('', '', 'width=2', 'height=2')
    wcompr.document.writeln("<p>Contato enviado com sucesso</p>")
})