const btn = document.getElementById("btn")

btn.addEventListener("click", () => {
    let wcompr = window.open('', '', 'width=2', 'height=2')
    wcompr.document.writeln("<p>Contato enviado com sucesso</p>")

})
