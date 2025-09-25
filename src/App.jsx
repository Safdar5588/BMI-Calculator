import { useState } from "react"


function App(){

  const[weight , setWeight] = useState()
  const[height , setHeight] = useState()
  const[bmi , setBmi] = useState()
  const[result , setResult] = useState()

  function handleInput(event){

    if(event.target.name== "weight"){
      setWeight(event.target.value)
    }

    if(event.target.name == "height"){
      setHeight(event.target.value)
    }

  }

  function Calculate(){
    // Formula of BMI = Weigth/m*m 
    // 1feet = 0.3048
    let meter = height * 0.3048
    let meterSquare = meter * meter
    let bmi = (weight /meterSquare).toFixed(3)
    setBmi(`Your BMI is : ${bmi}`)


    if(bmi < 19){
      setResult("You are under weight")
    }

    if(bmi >= 19 && bmi <= 25){
      setResult("Your weight is normal")
    }

    if(bmi >25){
      setResult("you are over weight")
    }

  }


  return(
    <>
    <div className="main">
      <div className="heading">
        <h1>BMI Calculator</h1>
      </div>
      <div className="inputs">
        <p>Enter Your Weight in (KG)</p>
        <input type="text"
        name="weight"
        onChange={handleInput}
        />
        <p>Enter Your Height in (FEET)</p>
        <input type="text"
         name="height"
         onChange={handleInput}
        />
      </div>
      <div className="button">
        <button onClick={Calculate}>Calculate</button>
      </div>
      <div className="result">
        <div>{bmi}</div>
        <div>{result}</div>
      </div>
    </div>
    </>
  )
}
export default App