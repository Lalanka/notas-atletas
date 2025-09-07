let atletas = [
    {
      nome: "Cesar Abascal",
      notas: [10, 9.34, 8.42, 10, 7.88]
    },
    {
      nome: "Fernando Puntel",
      notas:  [8, 10, 10, 7, 9.33]
    },
    {
      nome: "Daiane Jelinsky",
      notas: [7, 10, 9.5, 9.5, 8]
    },
    {
      nome: "Bruno Castro",
      notas: [10, 10, 10, 9, 9.5]
    }
   ];
   let notasMedia = []
   let Media = []
   atletas.forEach(function(atleta){
      atleta.notas.sort((a, b) => a - b)
   }) 

   atletas.forEach(function(atleta){
      notasMedia.push(atleta.notas.slice(1, 4)) 
   })

   notasMedia.forEach(function(notas){
    let quant = notas.length
    let soma = notas.reduce(function(inicial, total){
      return total + inicial
    }, 0)
    Media.push(soma/quant)
   })
  
  let contador = 0
  atletas.forEach(function(atleta){
    console.log(`Atleta: ${atleta.nome}`)
    console.log(`Notas Obtidas: ${atleta.notas}`)
    console.log(`Média Válida: ${Media[contador]}`)
    contador = contador + 1
  })
   