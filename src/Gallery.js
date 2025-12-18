import React from 'react'

const Gallery = ({data}) => {
  return (
    <div>
        <div className="picshow">
            {data.map( (item)=>(
                <img key={item.id}
                     src={item.webformatURL}
                     alt={item.tags} />
                            ) 

            )}

        </div>




    </div>
  )
}

export default Gallery