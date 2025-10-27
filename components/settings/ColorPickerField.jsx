import React from 'react'

const ColorPickerField = ({
    label,
    value,
    onHandleStyleChange
}) => {
    return (
        <div className='flex flex-col gap-1'>
            <label>
                {label}
            </label>
            <input
                value={value}
                type='color'
                onChange={(e) => onHandleStyleChange(e.target.value)}
            />
        </div>
    )
}

export default ColorPickerField