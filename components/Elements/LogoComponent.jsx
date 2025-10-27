import React from 'react'

const LogoComponent = ({style, url, imageUrl, outerStyle}) => {
  return (
    <div
        style={outerStyle}
    >
        <img src={url !== "#"? url : imageUrl} style={style}/>
    </div>
  )
}

export default LogoComponent