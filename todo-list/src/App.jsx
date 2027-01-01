import { useEffect, useState } from 'react'

function TodoItem({todo, onToggle, onDelete}) {
  return (
    <>
      <p>{todo.text}</p>
      <p>{todo.completed ? "Completed" : "Not Completed"}</p>

      <button onClick={() => onToggle(todo.id)}>
        {todo.completed ? "Undo" : "Complete"}
      </button>

      <button onClick={() => onDelete(todo.id)}>
        Delete
      </button>

    </>
  )
}

function TodoForm({onAdd}) {
  const [info, setInfo] = useState("");

  return (
    <>
      <input 
        value={info}
        onChange={(event) => setInfo(event.target.value)}
        type='text'
        placeholder='Enter a todo'
      />

      <button onClick={() => {onAdd()
        if(info.trim !== "") {
          setTodos([
            ...todos, {
              todo.id : Date.now(),
              todo.text : info.trim(),
              todo.completed : false

            }
          ])
        }
        setInfo("");
      }}
      >
        Add
      </button>
    </>
  )
}

function TodoList() {
  const [input, setInput] = useState(""); 

  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");

    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  const [filter, setFilter] = useState("all");

  let filteredTodos = todos;

  if (filter === "active") {
    filteredTodos = todos.filter((todo) => !todo.completed)
  }
  else if (filter === "completed") {
    filteredTodos = todos.filter((todo) => todo.completed)
  }

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos])


  function toggleTodo(id) {
    const updatedTodos = todos.map((todo) => {
      if(todo.id === id) {
        return {
          ...todo,
          completed  : !todo.completed
        }
      } 

      return todo;
    })

    setTodos(updatedTodos);
  }

  function deleteTodo(id) {
    const deletedTodo = todos.filter((todo) => todo.id !== id);

    setTodos(deletedTodo);
  }

  return (
    <>

      <h1>Todo List</h1>

      <input 
        value={input}
        onChange={(event) => setInput(event.target.value)}
        type='text'
        placeholder='Enter a todo'
      />

      <button onClick={() => {

        if(input.trim() !== "") {
          setTodos([...todos, {
            id: Date.now(),
            text: input.trim(),
            completed: false
          }]); 
        }

        setInput("")

        }}>

        Add
      </button>

      {todos.length === 0 ? <p>No todos yet. Add one!</p> : <p>You have {todos.length} {todos.length === 1 ? "todo" : "todos"}</p>}

      <div>
        <button onClick={() => setFilter("all")}>
          All
        </button>
        <button onClick={() => setFilter("active")}>
          Active
        </button>
        <button onClick={() => setFilter("completed")}>
          Completed
        </button>

      </div>

      {/* {filteredTodos.map((todo) => (
        <p key={todo.id}>

          <button onClick={() => {
            const newTodos = todos.map((item) => {
              if(item.id === todo.id) {
                return {
                  ...item,
                  completed: !item.completed
                }
              }

              return item;
            })

            setTodos(newTodos);
            }}>

            {todo.completed ? "Undo" : "Complete"}
          </button>

          {todo.text} -{'>'} {todo.completed ? "Completed" : "Not Completed"}

          <button 
            onClick={() => {const newTodos = todos.filter((item) => item.id !== todo.id);

            setTodos(newTodos)}}>

            Delete
          </button>

        </p>
      ))}  */}

      <button onClick={() => {
        const remainingTodos = todos.filter((item) => !item.completed)

        setTodos(remainingTodos)
        }}>
        Delete Complete Task
      </button>

      //
      {filteredTodos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />
      ))}

      {filteredTodos.map((todo) => (
        <TodoForm 
          key={todo.id}
          todo={todo}
          onAdd={}
        />
      ))}
    </>
  )
}

function App() {
  
  return (
    <>
      <TodoList />
    </>
  )
}

export default App