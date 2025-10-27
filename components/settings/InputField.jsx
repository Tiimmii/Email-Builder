import React from 'react'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'

const InputField = ({ label, value, onHandleChange }) => {

    return (
        <div>
            <label>{label}</label>
            {
                label == "Text Area" ? (
                    <Textarea
                        value={value}
                        onChange={(e) => onHandleChange(e.target.value)}
                    />
                ) : (
                    <Input
                        value={value}
                        onChange={(e) => onHandleChange(e.target.value)}
                    />
                )
            }
        </div>
    )
}

export default InputField