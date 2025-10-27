// COTAÇÕES DE MOEDA

const USD = 5.40

const EUR = 6.27

const GBP = 7.22

// OBTENDO OS ELEMENTOS

const form = document.querySelector("form")
const amount = document.getElementById("amount")
const currency = document.getElementById("currency")
const footer = document.querySelector("main footer")
const result = document.getElementById("result")
const description = document.getElementById("description")

// MANIPULAR OS INPUTS  PARA RECEBER SÓ NUMERO

amount.addEventListener("input", () => {
  // console.log(amount.value)
  const hasCharactersRegex = /\D+/g //esse regex pega tudo que não for numero
  
  //troca tudo que não for numero para espaço vazio
  amount.value = amount.value.replace(hasCharactersRegex, "")
})

//CAPUTURA O EVENTO DE SUBMIT (ENVIAR) DO FORM

form.onsubmit = (event) => {
  event.preventDefault() //desabilita a att dos dados 
  // console.log(amount.value)

  switch(currency.value){
    case "USD":
      convertCurrency(Number(amount.value), USD, "US$")
      break

    case "EUR":
      convertCurrency(amount.value, EUR, "€")  
      break

    case "GBP":
      convertCurrency(amount.value, GBP, "£")
      break  
  }


}


//FUNÇÃO PARA CONVERTER A MOEDA 

function convertCurrency(amount, price, symbol){
  // console.log(amount, price, symbol)
  try{
    //exibindo a cotação da moeda selecionada 
    description.textContent =`${symbol} 1 = ${formatCurrencyBRL(price)}`

    let total = amount * price
    if(isNaN(total))
    {
      throw new Error ("O valor informado não é um numero")
    }
    console.log(total)

    result.textContent = `${formatCurrencyBRL(total).replace("R$","")} Reais`

  //aplica a classe que exibe o footer para mostrar o resultado
  footer.classList.add("show-result")
  }catch(error){
    console.log(error)
    footer.classList.remove("show-result")
    alert("Não foi possivel converter. Tente novamente mais tarde!")
  }

}

//FORMATA A MOEDA EM REAL BRASILEIRO
function formatCurrencyBRL(value){
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  })
}