import React from 'react'

const ElementLayoutCard = ({
    layout
}) => {
    return (
        <div
            className='flex flex-col justify-center items-center border-dashed border rounded-xl p-3 group hover:shadow-md hover:border-primary hover:cursor-pointer'
        >
            {<layout.icon className='h-9 w-9 p-2 bg-gray-100 group-hover:bg-purple-100 rounded-full' />}
            <h2 className='text-sm'>{layout.label}</h2>
        </div>
    )
}

export default ElementLayoutCard