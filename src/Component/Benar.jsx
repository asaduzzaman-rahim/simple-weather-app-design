import React, { useState } from 'react'


const Benar = () => {

  // const [input, setInput]= useState("")
  // const [weather, setWeather]= useState()

  // const handleInput = (e)=>{
  //   setInput(e.target.value)
  // }

  
  // const handleClick = (e)=>{
  //   e.preventDefault()
  //   fetch(` `)
  //   .then((res)=>res.json())
  //   .then((finalWeather)=>{
  //     setWeather(finalWeather)

  //   })
  // }

  
  return (
    <>
      <div className='h-[100vh] w-[100%] bg-[#1b2d50] '>
        <div className='container mx-auto'>
          <h1 className='text-[50px] font-bold py-[50px] text-white'>Weather App</h1>

          <form action="#">
            <input type="search" 
            // onChange={handleInput}
            placeholder='Enter The City Name'
            className='w-[300px] h-[40px] pl-[10px] bg-white   rounded-[6px] '/> <br/>
            <button 
            // onClick={handleClick}
            className='my-10 py-2 px-6 font-bold rounded-[6px] bg-green-500 cursor-pointer'>Submite</button>
          </form>
          <div className='w-[400px] mx-auto bg-white mt-[40px] p-[25px] shadow-red-700'>
            
            <h3 className='font-bold text-[30px]'>Joypurhat <span className='bg-yellow-500'>IN</span></h3>
            <h2 className='font-bold text-[40px]'>9.62oc</h2>
            <img src="http://openweatherpam.org/img/w/50d.png" alt="Weather" />
            <p>Fog</p>
          </div>
        </div>
      </div>
    </>
  )
}

export default Benar

// 
