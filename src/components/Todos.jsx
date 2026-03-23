


import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeTodo, updateTodo, clearAll } from '../features/todoSlice'

function Todos() {
    const todos = useSelector(state => state.todos)
    const dispatch = useDispatch()

    const [editingId, setEditingId] = useState(null)
    const [editText, setEditText] = useState('')

    const startEdit = (todo) => {
        setEditingId(todo.id)
        setEditText(todo.text)
    }

    const saveEdit = () => {
        if (editText.trim()) {
            dispatch(updateTodo({ id: editingId, text: editText }))
        }
        setEditingId(null)
        setEditText('')
    }

    const cancelEdit = () => {
        setEditingId(null)
        setEditText('')
    }

    return (
        <>
            <div className="text-white text-2xl font-semibold mb-4">Your Todos</div>
            {todos.length === 0 ? (
                <div className="text-gray-400 text-center py-8">
                    No todos yet! Add one above. 😊
                </div>
            ) : (
                <>
                    <ul className="space-y-3">
                        {todos.map((todo) => (
                            <li
                                className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-zinc-700 px-4 py-3 rounded-lg shadow-md transition-all duration-300 hover:bg-zinc-600"
                                key={todo.id}
                            >
                                {editingId === todo.id ? (
                                    <>
                                        <input
                                            type="text"
                                            className="flex-1 bg-gray-700 rounded border border-gray-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-900 text-base outline-none text-gray-100 py-2 px-3 leading-8 transition-all duration-300 mr-2 mb-2 sm:mb-0"
                                            value={editText}
                                            onChange={(e) => setEditText(e.target.value)}
                                            placeholder="Edit todo..."
                                        />
                                        <div className="flex gap-2">
                                            <button
                                                onClick={saveEdit}
                                                className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded transition-all duration-300 transform hover:scale-105"
                                            >
                                                Save
                                            </button>
                                            <button
                                                onClick={cancelEdit}
                                                className="bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded transition-all duration-300"
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <div className='text-white flex-1 text-lg'>{todo.text}</div>
                                        <div className="flex gap-2 mt-2 sm:mt-0">
                                            <button
                                                onClick={() => startEdit(todo)}
                                                className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded transition-all duration-300 transform hover:scale-105 flex items-center gap-1"
                                            >
                                                ✏️ Edit
                                            </button>
                                            <button
                                                onClick={() => dispatch(removeTodo(todo.id))}
                                                className="bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded transition-all duration-300 transform hover:scale-105 flex items-center gap-1"
                                            >
                                                🗑️ Delete
                                            </button>
                                        </div>
                                    </>
                                )}
                            </li>
                        ))}
                    </ul>

                    {/* Clear All Button */}
                    <div className="flex justify-end mt-6">
                        <button
                            onClick={() => dispatch(clearAll())}
                            // className="bg-red-700 hover:bg-red-800 text-white font-semibold py-2 px-5 rounded-lg transition-all duration-300"

className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-indigo-500"


                        >
                            Clear All
                        </button>
                    </div>
                </>
            )}
        </>
    )
}

export default Todos
