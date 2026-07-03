import React, { useEffect, useReducer, useRef, useState } from 'react'
// const initialState = localStorage.getItem("todo") ? JSON.parse(localStorage.getItem("todo")) : [];
const initialState = {
       todo: [],
       task: "",
       editingId: null,
       filterTodo: [],
       currBtn: "All"
}
function reducer(state, action) {

       switch (action.type) {
              case "GET_TASK": {
                     const filterDatas =
                            state.currBtn === "All" ? action.payload : [];
                     const getState = {
                            ...state,
                            todo: action.payload,
                            filterTodo: filterDatas,
                     }
                     return getState
              }

              case "SET_TASK": {
                     const setTask = {
                            ...state,
                            task: action.payload
                     }
                     return setTask
              }
              case "ADD_TASK": {
                     const updatedTodo = [
                            ...state.todo,
                            {
                                   completed: false,
                                   id: Date.now(),
                                   title: action.payload,
                            },
                     ];

                     localStorage.setItem("todo", JSON.stringify(updatedTodo));

                     const filterTodo =
                            state.currBtn === "Active"
                                   ? updatedTodo.filter(task => !task.completed)
                                   : state.currBtn === "Done"
                                          ? updatedTodo.filter(task => task.completed)
                                          : updatedTodo;

                     return {
                            ...state,
                            todo: updatedTodo,
                            filterTodo,
                            task: "",
                     };
              }
              case "SET_BTN": {
                     const currBtn = {
                            ...state,
                            currBtn: action.payload
                     }
                     return currBtn
              }
              case "FilterTodo": {
                     const filterTodo =
                            action.payload === "Active"
                                   ? state.todo.filter(task => !task.completed)
                                   : action.payload === "Done"
                                          ? state.todo.filter(task => task.completed)
                                          : state.todo;

                     return {
                            ...state,
                            currBtn: action.payload,
                            filterTodo,
                     };
              }
              case "ToggleComplete": {
                     const toggleTodo = state.todo.map((task) =>
                            task.id === action.payload.id
                                   ? {
                                          ...task,
                                          completed: action.payload.toggle,
                                   }
                                   : task
                     );

                     localStorage.setItem("todo", JSON.stringify(toggleTodo));

                     const filterTodo =
                            state.currBtn === "Active"
                                   ? toggleTodo.filter(task => !task.completed)
                                   : state.currBtn === "Done"
                                          ? toggleTodo.filter(task => task.completed)
                                          : toggleTodo;

                     return {
                            ...state,
                            todo: toggleTodo,
                            filterTodo,
                     };
              }
              case "START_EDIT":
                     return {
                            ...state,
                            editingId: action.payload,
                     };
              case "SAVE_EDIT":
                     return {
                            ...state,
                            editingId: null,
                     };
              case "DeleteTask": {
                     const newTodo = state.todo.filter((task) => task.id != action.payload)
                     return {
                            ...state,
                            todo: newTodo,
                            filterTodo: newTodo
                     }
              }
              case "UPDATE_TITLE": {
                     const updatedTodo = state.todo.map((task) =>
                            task.id === action.payload.id
                                   ? {
                                          ...task,
                                          title: action.payload.title,
                                   }
                                   : task
                     );

                     localStorage.setItem("todo", JSON.stringify(updatedTodo));

                     return {
                            ...state,
                            todo: updatedTodo,
                            filterTodo: updatedTodo,
                     };
              }
              default:
                     return state
       }
}

const TodoReduce = () => {
       const [state, dispatch] = useReducer(reducer, initialState);

       const todoTitleRef = useRef(null);
       useEffect(() => {
              if (state.editingId !== null) {
                     todoTitleRef.current?.focus();
              }
       }, [state.editingId]);
       useEffect(() => {
              const todo = localStorage.getItem("todo") ? JSON.parse(localStorage.getItem("todo")) : []
              // console.log(todo);

              function setTodo(todo) {
                     dispatch({ type: "GET_TASK", payload: todo })
              }
              setTodo(todo)


       }, [])
       return (
              <div className="min-h-screen bg-gray-100 flex justify-center items-start py-10">
                     <div className="w-full max-w-xl bg-white rounded-xl shadow-lg p-6">

                            {/* Heading */}
                            <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
                                   Todo App
                            </h1>

                            {/* Input */}
                            <form className="flex gap-3 mb-6">
                                   <input
                                          value={state.task}
                                          onChange={(e) =>
                                                 dispatch({
                                                        type: "SET_TASK",
                                                        payload: e.target.value,
                                                 })
                                          }
                                          type="text"
                                          placeholder="Enter your task..."
                                          className="flex-1 px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                                   />

                                   <button
                                          type="button"
                                          onClick={() =>
                                                 dispatch({
                                                        type: "ADD_TASK",
                                                        payload: state.task,
                                                 })
                                          }
                                          className="px-6 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                                   >
                                          Add
                                   </button>
                            </form>

                            {/* Filter Buttons */}
                            <div className="flex justify-center gap-3 mb-6">
                                   <button
                                          onClick={() =>
                                                 dispatch({
                                                        type: "FilterTodo",
                                                        payload: "All",
                                                 })
                                          }
                                          className={`px-4 py-2 rounded-full transition ${state.currBtn === "All"
                                                 ? "bg-blue-600 text-white"
                                                 : "bg-gray-200 hover:bg-gray-300"
                                                 }`}
                                   >
                                          All
                                   </button>

                                   <button
                                          onClick={() =>
                                                 dispatch({
                                                        type: "FilterTodo",
                                                        payload: "Active",
                                                 })
                                          }
                                          className={`px-4 py-2 rounded-full transition ${state.currBtn === "Active"
                                                 ? "bg-green-600 text-white"
                                                 : "bg-gray-200 hover:bg-gray-300"
                                                 }`}
                                   >
                                          Active
                                   </button>

                                   <button
                                          onClick={() =>
                                                 dispatch({
                                                        type: "FilterTodo",
                                                        payload: "Done",
                                                 })
                                          }
                                          className={`px-4 py-2 rounded-full transition ${state.currBtn === "Done"
                                                 ? "bg-purple-600 text-white"
                                                 : "bg-gray-200 hover:bg-gray-300"
                                                 }`}
                                   >
                                          Done
                                   </button>
                            </div>

                            {/* Todo List */}
                            <div className="space-y-3">

                                   {state.filterTodo.length > 0 ? (
                                          state.filterTodo.map((task) => (
                                                 <div
                                                        key={task.id}
                                                        className="flex items-center justify-between bg-gray-50 rounded-xl p-4 shadow-sm hover:shadow-md transition"
                                                 >
                                                        <div className="flex items-center gap-3 flex-1">
                                                               <input
                                                                      type="checkbox"
                                                                      checked={task.completed}
                                                                      onChange={() =>
                                                                             dispatch({
                                                                                    type: "ToggleComplete",
                                                                                    payload: {
                                                                                           id: task.id,
                                                                                           toggle: !task.completed,
                                                                                    },
                                                                             })
                                                                      }
                                                                      className="w-5 h-5"
                                                               />

                                                               <input
                                                                      ref={state.editingId === task.id ? todoTitleRef : null}
                                                                      type="text"
                                                                      value={task.title}
                                                                      readOnly={state.editingId !== task.id}
                                                                      onChange={(e) =>
                                                                             dispatch({
                                                                                    type: "UPDATE_TITLE",
                                                                                    payload: {
                                                                                           id: task.id,
                                                                                           title: e.target.value,
                                                                                    },
                                                                             })
                                                                      }
                                                                      className={`flex-1 bg-transparent outline-none ${task.completed
                                                                             ? "line-through text-gray-400"
                                                                             : "text-gray-700"
                                                                             }`}
                                                               />
                                                        </div>

                                                        <div className="flex gap-2 ml-4">
                                                               <button onClick={() =>
                                                                      dispatch({
                                                                             type:
                                                                                    state.editingId === task.id
                                                                                           ? "SAVE_EDIT"
                                                                                           : "START_EDIT",
                                                                             payload: task.id,
                                                                      })
                                                               }
                                                                      className="px-3 py-2 rounded-lg bg-yellow-500 hover:bg-yellow-600 text-white"
                                                               >
                                                                      {state.editingId === task.id ? "Save" : "Edit"}
                                                               </button>

                                                               <button onClick={() =>
                                                                      dispatch({
                                                                             type: "DeleteTask",
                                                                             payload: task.id
                                                                      })}
                                                                      className="px-3 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white"
                                                               >
                                                                      Delete
                                                               </button>
                                                        </div>
                                                 </div>
                                          ))
                                   ) : (
                                          <div className="text-center py-12">
                                                 <h2 className="text-2xl font-semibold mt-4">
                                                        No Tasks Found
                                                 </h2>

                                                 <p className="text-gray-500 mt-2">
                                                        {state.currBtn === "All" &&
                                                               "Create your first task."}

                                                        {state.currBtn === "Active" &&
                                                               "No active tasks."}

                                                        {state.currBtn === "Done" &&
                                                               "No completed tasks."}
                                                 </p>
                                          </div>
                                   )}
                            </div>

                            {/* Footer */}
                            <div className="mt-8 flex justify-between text-gray-600 border-t pt-4">
                                   <span>Total: {state.todo.length}</span>

                                   <span>
                                          Completed:{" "}
                                          {state.todo.filter((task) => task.completed).length}
                                   </span>

                                   <span>
                                          Pending:{" "}
                                          {state.todo.filter((task) => !task.completed).length}
                                   </span>
                            </div>
                     </div>
              </div>
       );
}

export default TodoReduce
