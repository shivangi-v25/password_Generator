import React, { useState, useCallback, useEffect, useRef } from 'react'

const App = () => {
  const [length, setlength] = useState(8)
  const [Numberallowed, setNumberallowed] = useState(false)
  const [characterallowed, setCharacterallowed] = useState(false)
  const [Password, setPassword] = useState("")
  const passwordRef = useRef(null)

  const passwordGenrator = useCallback(() => {
    let pass = ""
    let str = "abcdefghijklmnopqrstuvwxyz"
    if (Numberallowed) str += "12345678910"
    if (characterallowed) str += "!@#$%^&*()_+-=[]{}|;:'\",.<>?/`~"

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length)
      pass += str.charAt(char)
    }

    setPassword(pass)
  }, [length, Numberallowed, characterallowed, setPassword])


  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current.select()
    // passwordRef.current.setSelectionRange(0, 9)
    window.navigator.clipboard.writeText(Password)
  }, [Password])

  useEffect(() => {
    passwordGenrator()
  }, [length, Numberallowed, characterallowed])



  return (
    <>

      <div className=" w-full max-w-md mx-auto shadow-md rounded-lg px-4  py-3 my-8 text-orange-600  bg-gray-500">
        <h1 className=" text-center text-white">Password Generator</h1>
        <div className='flex shadow rounded-lg overflow-hidden mb-4'>
          <input type="text"
            value={Password}
            className='outline-none w-full px-2 py-1 bg-gray-50'
            placeholder='Password'
            ref={passwordRef}
            readOnly

          />
          <button onClick={copyPasswordToClipboard} className='outline-none bg-blue-600 text-white px-3 py-0.5 shrink-0'>copy</button>
        </div>
        <div className='flex  text-sm gap-x-2'>
          <input type="range" min={6} max={50}
            value={length}
            minLength={1}
            maxLength={100}
            className='cursor-pointer'
            onChange={(e) => {
              setlength(e.target.value)
            }} />
          <label >Length:{length}</label>
          <div className='flex items-center gap-x-1'>
            <input type="checkbox"
              id='numberAllowed'
              defaultChecked={Numberallowed}
              onChange={() => {
                setNumberallowed((prev) => !prev)
              }}

            />
            <label htmlFor="numberAllowed">Number</label>
            <input type="checkbox"
              id='characterallowed'
              defaultChecked={characterallowed}
              onChange={() => {
                setCharacterallowed((prev) => !prev)
              }}

            />
            <label htmlFor="characterallowed">Character</label>
          </div>
        </div>

      </div>
    </>
  )
}

export default App
