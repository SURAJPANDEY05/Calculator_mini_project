import React, { useState } from 'react'
import "../StylingComponents/Cal.css"

function Cal() {


    const [data, setData] = useState("");

    const getValue = (event) => {
        console.log(event.target.value);
        setData(data.concat(event.target.value))
    }


    const Calculation = () => {
        setData(eval(data).toString())
    }

    function getBack() {
        setData(data.slice(0, -1))
    }

    function getClear() {
        setData("")
    }


    return (
        <>
            <div className="Container">
                {/*  Casio branding */}
                <div className="nameMain">
                    <div className="casioName"> CASIO</div>
                    <div className="FxName"> Fx9001</div>
                </div>

                <div className="input_field">
                    <input placeholder='00' value={data} />
                </div>
                <br />
                <br />
                <div className="symbole">
                    <button onClick={getValue} value="(" >(</button>
                    <button onClick={getValue} value=")" >)</button>
                    <button onClick={getValue} value="%" >%</button>
                    <button id='AC' onClick={getClear} value="AC" >AC</button>
                    <br />

                    <button onClick={getValue} value="7" >7</button>
                    <button onClick={getValue} value="8" >8</button>
                    <button onClick={getValue} value="9" >9</button>
                    <button onClick={getValue} value="*" >X</button>
                    <br />
                    <button onClick={getValue} value="4" >4</button>
                    <button onClick={getValue} value="5" >5</button>
                    <button onClick={getValue} value="6" >6</button>
                    <button onClick={getValue} value="-" >-</button>
                    <br />
                    <button onClick={getValue} value="1" >1</button>
                    <button onClick={getValue} value="2" >2</button>
                    <button onClick={getValue} value="3" >3</button>
                    <button onClick={getValue} value="+" >+</button>
                    <br />

                    <button onClick={getValue} value="0" >0</button>
                    <button onClick={getValue} value="00" >00</button>
                    <button onClick={getBack} value="" >Back</button>
                    <button onClick={getValue} value="/" >/</button>

                    <br />
                    <button onClick={getValue} value="." >.</button>
                    <button onClick={getValue} value="000" >000</button>


                    <button id='equal' onClick={Calculation} >=</button>




                </div>

            </div>



        </>
    )
}

export default Cal