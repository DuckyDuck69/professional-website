import React, { useState } from 'react'

const Model = () => {
  const modelImages = ["/drexel_dragon_black.png", "/ducphan_fun.jpg", "/drexel.png", "/ducphan_vest3.jpg"];
  const [idx, setIdx] = useState(0); //initial value to 0

  const nextImage = () => {
    setIdx(i => (i+1) % modelImages.length)
  }
  return (
    <>
      <div>
        <div>
          <h3>When-I-have-money activity</h3>
          <p>I was a fan of Lego and other building blocks brand since I was a kid. I mainly used them to recreate some of my favorite ships, tanks, planes, spacecrafts, etc.</p>
          <p>Later, I also worked with other type of models than just building blocks. I immersed in Gundam and wood, scale models</p>
          <p>I played lots of warfare game, so you could see I have a lot of historical models in my collection</p>
          <h4>~Models~</h4>
        </div>
        <div className='static m-2'>
          <img className='w-1/3 h-auto' onClick={nextImage} src={modelImages[idx]}></img>
        </div>
      </div>
    </>
  )
}

export default Model