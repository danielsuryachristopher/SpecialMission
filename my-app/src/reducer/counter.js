import React from 'react'
import { configureStore } from '@reduxjs/toolkit'

const initialState = { count: 0, theme:"light"}

function counterReducer(state = initialState, action) {
    switch (action.type) {
        case 'increment':
            return { 
                count: state.count + 1,
                theme: state.theme
            }
        case 'decreament':
            return { 
                count: state.count - 1,
                theme: state.theme
            }
        
        
        case 'changeColor':

        return{
            count: state.count,
            theme: state.theme === 'light' ? 'dark' : 'light'
        }
        default:
            return state;
    }
}

const store = configureStore({reducer: counterReducer})

export {
    store,
    counterReducer
}