"use client";
import Layout from '@/constants/Layout'
import React from 'react'
import ElementLayoutCard from './ElementLayoutCard'
import ElementList from '@/constants/ElementList'
import { dragDropElementStore } from '@/store/ZStore';

const ElementsSidebar = () => {
    const {dragElementLayout, setDragElementLayout } = dragDropElementStore();
    const onDragLayoutStart = (layout) => { 
        setDragElementLayout({
            dragLayout: {...layout, id: Date.now()},
        })
    }

    const onDragElementStart = (layout) => {
        setDragElementLayout({
            dragElement: {...layout, id: Date.now()},
        })
    }

    return (
        <div className='p-5 h-screen shadow-sm'>
            <h2 className='font-bold text-lg'>Layouts</h2>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
                {
                    Layout.map((layout, index) => (
                        <div key={index} draggable onDragStart={()=>onDragLayoutStart(layout)}>
                            <ElementLayoutCard layout={layout} />
                        </div>
                    ))
                }
            </div>
            <h2 className='font-bold text-lg mt-6'>Elements</h2>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
                {
                    ElementList.map((layout, index) => (
                        <div key={index} draggable onDragStart={()=>onDragElementStart(layout)}>
                            <ElementLayoutCard layout={layout} />
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default ElementsSidebar