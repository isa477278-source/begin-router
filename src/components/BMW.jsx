import React from 'react'
import b from '../img/bmw-i4-front-quarter-720x405px.jpg'

const BMW = () => {
  return (
    <div>
        <h2>BMW</h2>
        <img style={{width: '400px', height: '210px', borderRadius: '40px'}} src={b} alt="bmw" />
    </div>
  )
}

export default BMW