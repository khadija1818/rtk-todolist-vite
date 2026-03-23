import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
    todos: [{ id: 1, text: "Hello " }]
}

export const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        addTodo: (state, action) => {
            const todo = {
                id: nanoid(), 
                text: action.payload
            }
            state.todos.push(todo)
            console.log(todo)
        },
        removeTodo: (state, action) => {
            state.todos = state.todos.filter((todo) => todo.id !== action.payload)
        },
        // Yeh updateTodo ko reducers ke andar add karo
        clearAll: (state) => {
    state.todos = []
},

        updateTodo: (state, action) => {
            const { id, text } = action.payload;  // { id, text } expect karo
            const todo = state.todos.find((todo) => todo.id === id);
            if (todo) {
                todo.text = text;  // Text update karo
            }
        },
    }
})

// Export sab actions, including updateTodo
// export const { addTodo, removeTodo, updateTodo } = todoSlice.actions
export const { addTodo, removeTodo, updateTodo, clearAll } = todoSlice.actions

export default todoSlice.reducer
