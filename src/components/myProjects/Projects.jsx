import React from 'react'
import ChessGame from './ChessGame'
import Productivity from './Productivity'
import Sleepify from './Sleepify'
import CommandPrompt from './CommandPrompt'

const Projects = () => {
  return (
    <>
        <div>
          <h2 className='text-2xl text-center mb-8'>My Projects</h2>
        </div>
        <div className='flex justify-center space-x-6 ml-4 mr-4'>
          <ChessGame/>
          <Productivity/>
          <Sleepify/>
          <CommandPrompt/>
        </div>
    </>
  )
}

export default Projects