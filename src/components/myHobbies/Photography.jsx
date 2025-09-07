import React, { useState } from 'react'

const Photography = () => {
  const photoImg = ["/H.png", "/name.png", "/ducphan.jpg", "/drexel.png", "/drexel_dragon_black.png"];
  const [idx, setIdx] = useState(0);
  const nextImg = () =>{
    setIdx(i => Math.abs(i+1) % photoImg.length);
  }
  const previousImg = () =>{
    if(idx == 0){
      setIdx(i => i = 4);
    }
    else{
      setIdx(i => (i-1));
    }
  }
  return (
    <>
      <h3>On-the-vacation activity</h3>
      <p>This is a new hobby to me, only abut 2-3 years old. I picked this up because I wanted to make a moment immortal. I found camera interesting and felt like a witch when using Photosop and Lightroom for the first time, so I decided to buy my own camera and began my journey.</p>
      <p>I chose <a href="https://a.co/d/9pVI7lF">Nikon Z50</a>, an ASPC camera, to be the one to share this journey with me. I chose it because I wanted something versatile: lightweight with a good sensor, 4k capability, and good RAW file for its budget. This beauty caught my eyes.</p>
      <h4>~Gallery</h4>
      <div className='flex justify-start'>
        <button className='w-1/4' onClick={previousImg}>&#10094;</button>
        <div className='w-1/2'>
          <img className='h-11 w-auto' src={photoImg[idx]}></img>
        </div>
        <button className='w-1/4' onClick={nextImg}>&#10095;</button>
      </div>
    </>
  )
}

export default Photography