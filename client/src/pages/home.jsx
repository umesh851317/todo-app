import React, { useEffect, useRef, useState } from 'react'

const Home = () => {
       const [todo, setTodo] = useState(() => {
              const saved = localStorage.getItem("todo");
              return saved ? JSON.parse(saved) : [];
       });
       const [task, setTask] = useState("")
       const [editingId, setEditingId] = useState(null);
       const todoTitleRef = useRef()
       const [filterTodo, setFilterTodo] = useState([])
       const [currBtn, setCurrBtn] = useState('All')

       const AddTask = (e) => {
              e.preventDefault();

              if (task.trim() === "") return;

              const newTask = {
                     id: Date.now(),
                     title: task,
                     completed: false,
              };

              const newTodo = [...todo, newTask];

              setTodo(newTodo);
              setTask("");
       };

       const updateTitle = (id, newTitle) => {
              setTodo(
                     todo.map((task) =>
                            task.id === id
                                   ? { ...task, title: newTitle }
                                   : task
                     )
              );
              const updatetodo = todo.map((task) =>
                     task.id === id
                            ? { ...task, title: newTitle }
                            : task
              )

              localStorage.setItem("todo", JSON.stringify(updatetodo))
       };
       const toggleComplete = (index) => {
              setTodo(
                     todo.map((task) => task.id === index ?
                            { ...task, completed: !task.completed }
                            : task
                     )
              );
       };

       const deleteTodo = (id) => {
              setTodo(todo.filter((task) => task.id !== id));
       };

       useEffect(() => {
              if (editingId !== null) {
                     todoTitleRef.current?.focus();
              }
       }, [editingId]);

       useEffect(() => {
              localStorage.setItem("todo", JSON.stringify(todo));
       }, [todo])

       useEffect(() => {
              if (currBtn === "Active") {
                     setFilterTodo(todo.filter(task => !task.completed));
              } else if (currBtn === "Done") {
                     setFilterTodo(todo.filter(task => task.completed));
              } else {
                     setFilterTodo(todo);
              }

       }, [currBtn, todo]);
       return (
              <main className='h-[90%] flex items-center justify-center pt-2 bg-[#cde2f6]'>
                     <div className=' rounded-3xl h-[92%] w-150 bg-[#a7cbed] p-2 text-black
                     flex flex-col items-center gap-3'>
                            {/* input task */}
                            <section className='w-[93%] h-[12%] rounded-2xl flex justify-center items-center'>
                                   <h1 className='bg-gray-800 text-amber-50 h-[75%] w-[15%] text-3xl rounded-2xl flex justify-center items-center'>Tasks</h1>
                            </section >
                            <form onSubmit={AddTask}
                                   className="w-[93%] flex items-center gap-3">
                                   <input
                                          value={task}
                                          onChange={(e) => setTask(e.target.value)}
                                          type="text"
                                          placeholder="Enter task"
                                          className="flex-1 border rounded-lg p-3"
                                   />

                                   <button type='submit'
                                          className="bg-gray-800 text-white px-6 py-3 rounded-lg">
                                          + Add
                                   </button>
                            </form>
                            {
                                   todo.length > 0 ? (
                                          <section className="w-[93%] border rounded-lg p-4">

                                                 {/* Filter Buttons */}
                                                 <div className="flex gap-3 mb-4">
                                                        <button onClick={() => setCurrBtn("All")}
                                                               className={`px-2 py-1 border rounded 
                                                 ${currBtn == "All" ? "bg-gray-800 text-amber-50" : "bg-gray-400"} `}>All</button>
                                                        <button onClick={() => setCurrBtn("Active")}
                                                               className={`px-2 py-1 border rounded 
                                                 ${currBtn == "Active" ? "bg-gray-800 text-amber-50" : "bg-gray-400"} `}>Active</button>
                                                        <button onClick={() => setCurrBtn("Done")}
                                                               className={`px-2 py-1 border rounded
                                                 ${currBtn == "Done" ? "bg-gray-800 text-amber-50" : "bg-gray-400"}`}>Done</button>
                                                 </div>

                                                 {/* Todo Item */}
                                                 {
                                                        filterTodo.length > 0 ? (
                                                               filterTodo.map((task, index) => (
                                                                      <div key={index}
                                                                             className="flex  items-center justify-between gap-2 border rounded p-2">

                                                                             {/* Left Side */}
                                                                             <div className="flex items-center gap-3">
                                                                                    <input
                                                                                           // disabled={editingId !== task.id}
                                                                                           type="checkbox"
                                                                                           checked={task.completed}
                                                                                           onChange={() => toggleComplete(task.id)}
                                                                                    />

                                                                                    <input
                                                                                           disabled={editingId !== task.id}
                                                                                           type="text"
                                                                                           value={task.title}
                                                                                           onChange={(e) => updateTitle(task.id, e.target.value)}
                                                                                           ref={editingId === task.id ? todoTitleRef : null}
                                                                                    />
                                                                             </div>

                                                                             {/* Right Side */}
                                                                             <div className="flex gap-2">
                                                                                    <button onClick={() =>
                                                                                           editingId === task.id
                                                                                                  ? setEditingId(null)
                                                                                                  : setEditingId(task.id)
                                                                                    }
                                                                                           className="px-3 py-1 bg-blue-500 text-white rounded">
                                                                                           {editingId === task.id ? "Save" : "Edit"}
                                                                                    </button>

                                                                                    <button onClick={() => deleteTodo(task.id)}
                                                                                           className="px-3 py-1 bg-red-500 text-white rounded">
                                                                                           Delete
                                                                                    </button>
                                                                             </div>

                                                                      </div>
                                                               ))
                                                        ) : (
                                                               <div>
                                                                      {/* {currBtn == "All" && <div>Please add task </div>} */}
                                                                      {currBtn == "Active" && <div>You don't have any active task </div>}
                                                                      {currBtn == "Done" && <div>not complete task yet </div>}
                                                               </div>
                                                        )
                                                 }


                                          </section>
                                   ) : (
                                          <section>you don't have add task yet</section>
                                   )
                            }

                     </div>
              </main>
       )
}

export default Home
