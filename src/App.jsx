import './App.css';
import Counter from './counter'
import Batsman from './batsman';
import Users from './users';
import Friends from "./friends";
import Posts from './posts';
import Comments from './comments';
import Todos from './todos';
import { Suspense } from 'react';



// const fetchUsers = fetch("https://jsonplaceholder.typicode.com/users")
// .then(res => res.json())

// paractice me
// const fetchComments = fetch("https://jsonplaceholder.typicode.com/comments")
// .then(res =>res.json())

// const fetchFriends= async()=>{
//   const res = await fetch("https://jsonplaceholder.typicode.com/users");
//   return res.json();
// }

// const fetchPosts = async() =>{
//   const res = await fetch("https://jsonplaceholder.typicode.com/posts")
//   return res.json();
// }

// practice me

const fetchTodos = async() => {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos");
  return res.json();
}

function App() {
  
  // const friendsPromise =  fetchFriends()
  // const postsPromise = fetchPosts();
  const todosPromise = fetchTodos();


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
      {/* <Suspense fallback={<h4>posts are coming.....</h4>}>
        <Posts postsPromise={postsPromise}></Posts>
      </Suspense> */}
       {/* // me */}
      {/* <Suspense fallback={<h3>loading....</h3>}>
      <Comments fetchComments={fetchComments}></Comments>

      </Suspense> */}

      {/* <Suspense fallback={<h3>loading...</h3>}>
        <Users fetchUsers={fetchUsers}></Users>
      </Suspense> */}

      {/* <Suspense fallback={<h3>friends are coming for treat..</h3>}>
      <Friends friendsPromise={friendsPromise}></Friends>

      </Suspense>
       */}

       {/* me */}
       <Suspense fallback={<h3>todo loading....</h3>}>
       <Todos todosPromise={todosPromise}></Todos>

       </Suspense>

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
