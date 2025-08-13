import React from 'react'
import Joe from "../../assets/images/joe.jpg"
import Button from '../Button/Button'

const Card = ({ text, description, image, btnText }) => {
  return (
    <div className='cardComponent'>
        <div style={{ justifyContent: "center" }} >
            <img src={image} alt="Joe" width={100} height={100}/>
        </div>
        <p>{text}</p>
        <p>{description}</p>
        <Button bgColor={"#000"} colorParams={"red"} action={()=> alert("Button clicked")} text={btnText}/>
    </div>
  )
}

export default Card