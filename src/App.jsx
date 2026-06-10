import { useState , useCallback , useEffect , useRef} from "react"

function App() {
   const [length, setlength] = useState(10);
   const [isNumberAllowed , setisNumberAllowed ] = useState(false);
   const [isCharAllowed , setCharAllowed ] = useState(false);
   const [password , setpassword ] = useState("");

   const Passwordref = useRef(null)
   const copypasswordtoclipboard = useCallback(()=>{
      Passwordref.current?.select()
      window.navigator.clipboard.writeText(password)
   }, [password])
   const passwordgeneretor = useCallback(()=>{
       let pass = ""
       let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"

       if(isNumberAllowed) str += "0123456789"
       if(isCharAllowed) str +="`~!@#$%^&*(){}[]-+"

       for(let i = 1 ; i<length ; i++){
        let charindex = Math.floor(Math.random()* str.length + 1)
        pass += str.charAt(charindex)
       }

       setpassword(pass)
   } , [length , isNumberAllowed , isCharAllowed])

   useEffect(() =>{
    passwordgeneretor()
   } , [length , isNumberAllowed , isCharAllowed , passwordgeneretor])


  return (
    <div className="w-full max-w-md mx-auto shadow-md rounded-xl my-8 text-orange-500 bg-blue-600 mt-2  px-4">
      <h1>Password Generator</h1>
      <div className="flex rounded-xl  overflow-hidden mb-4">
        <input type="text"
        value={password}
        className="w-full mt-2 mb-2 outline-none py-1" 
        placeholder="Password"
        readOnly style={{backgroundColor: "white"}}
        ref={Passwordref} />
        <button onClick={copypasswordtoclipboard}>Copy</button>
      </div>

      <div className="flex text-sm gap-x-2">
        <div className="flex items-centre gap-x-1">
          <input type="range" 
          min={10}
          max={80}
          value={length}
          className="cursor-pointer"
          onChange={(e)=>(setlength(e.target.value))} />
           <label htmlFor="">Length:{length}</label>
        </div>
        <div className="flex items-center gap-x-1">
          <input type="checkbox" name="" id="NumberInpur"
          defaultChecked = {isNumberAllowed}
         // onChange={() => (setisNumberAllowed(true))}
         onChange={() => (setisNumberAllowed((prev)=>!(prev)))} />
         <label htmlFor="NumInput">Number</label>
        </div>
        <div className="flex items-center gap-x-1">
          <input type="checkbox" name="" id="NumberInpur"
          defaultChecked = {isCharAllowed}
         // onChange={() => (setisNumberAllowed(true))}
         onChange={() => (setCharAllowed((prev)=>!(prev)))} />
         <label htmlFor="CharInput">Character</label>
        </div>
      </div>
    </div>
  )
}

export default App
