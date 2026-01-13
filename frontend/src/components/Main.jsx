import React from 'react'
import Button from './button'

const Main = () => {
  return (
    <>
      <div className='container'>
        <div className='p-5 text-center bg-light-dark rounded'>
          <h1 className='text-light'>Market Analysis System</h1>
          <p className='text-light lead'>Welcome to Markket Analysis Portal. Predict your stocks here</p>
          <Button text="Login" class="btn-outline-info" />
        </div>
      </div>
    </>
  )
}

export default Main