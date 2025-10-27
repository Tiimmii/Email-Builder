import React from 'react'

const TextComponenet = ({ style, textarea, outerStyle }) => {
    return (
        <div style={outerStyle}>
            <h2
                style={style}
            >
                {textarea}
            </h2>
        </div>
    )
}

export default TextComponenet