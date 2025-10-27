import React from 'react'

const ImagePreview = ({ url }) => {
    return (
        <>
            <h2>Image Preview</h2>
            <div className='w-full h-[200px] p-3'>
                <img src={url != "#" ? url : "/placeholder.png"} alt='image preview' className='size-full object-cover' />
            </div>
        </>
    )
}

export default ImagePreview