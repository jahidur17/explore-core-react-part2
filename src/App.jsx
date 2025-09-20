
import './App.css';
import Counter from './counter'
import Batsman from './batsman';
import Users from './users';



function App() {
  
   function handleClick(){
    alert('i am clicked.')
   }
   
   const handleClick3 = () =>{
    alert('clicked3')
   }

  const handleAdd5 = (num) => {
    const newNum = num + 5;
    alert(newNum);
  }



  return (
    <>
      <h1>Vite + React</h1>
      <Users></Users>

      <Batsman></Batsman>
      <Counter></Counter>

      {/* <button onclick="handleClick()">click me</button> */}
      <button onClick={handleClick}>click me</button>
      <button
        onClick={function handleClick2() {
          alert("clicked 2");
        }}
      >
        click me
      </button>

      <button onClick={handleClick3}>submite me</button>
      <button onClick={() => alert("wow bro")}>submite me 2</button>

      <button onClick={() => handleAdd5(10)}>click add 5</button>
    </>
  );
}

export default App
