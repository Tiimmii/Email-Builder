import { create } from "zustand";

export const useScreenStore = create((set)=>({
    screenSize : "desktop",
    setScreenSize : (value) => set({ screenSize : value})
}))

export const dragDropElementStore = create((set)=>({
    dragElementLayout: undefined,
    setDragElementLayout: (value) => set({ dragElementLayout : value})
}))

export const templateElementStore = create((set)=>({
    templateLayout: [],
    setTemplateLayout: (value) => set({ templateLayout : value})
}))

export const selectedElementStore = create((set)=>({
    selectedElement: undefined,
    setSelectedElement: (value) => set({ selectedElement: value})
}))