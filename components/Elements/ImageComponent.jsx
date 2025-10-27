import React from 'react'

const ImageComponent = ({style, url, imageUrl, outerStyle}) => {
  return (
    <div style={outerStyle}>
        <img src={url !== "#"? url : imageUrl} style={style} alt='image'/>
    </div>
  )
}

export default ImageComponent