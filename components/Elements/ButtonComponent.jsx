import React from 'react'

const ButtonComponent = ({ style, content, url, outerStyle }) => {
    return (
        <div style={outerStyle}>
            <a href={url}>
                <button
                    style={style}
                >
                    {content}
                </button>
            </a>
        </div>
    )
}

export default ButtonComponent