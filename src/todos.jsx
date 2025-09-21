import { use } from "react";
import Todo from "./todo";
export default function Todos({ todosPromise }) {
    const todos = use(todosPromise)
    console.log(todos);
    
  return (
    <div>
      <h3>todos: {todos.length}</h3>
      {
        todos.map(todo => <Todo key={todo.id} todo={todo}></Todo>)
      }
    </div>
  );
}