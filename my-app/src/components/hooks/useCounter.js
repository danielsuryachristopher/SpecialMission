import { create } from 'zustand'

const useCounter = create((set) => ({
    color: "lightblue",
    setRed: () => set({ color: "red" }),
    setBlue: () => set({ color: "blue" }),
    setGreen: () => set({ color: "green" }),
    reset: () => set({ color: "lightblue" }),
    
    count: 0,
    theme: "light",
    increaseCounter: () => set((state) => ({
        ...state,
        count: state.count + 1
    })
    ),
    decreaseCounter: () => set((state) => ({
        ...state,
        count: state.count - 1
    })
    ),
    changeTheme: () => set({
        ...state,
        theme: state.theme === 'light' ? 'dark' : 'light'
    }

    
    )}))

export default useCounter