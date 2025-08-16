import React from 'react'

const Navbar = () => {
  return (
 <>
  <nav className="navbar navbar-dark border-secondary bg-dark px-4 " style={{paddingBottom:"20px"}}>
    <h3 className='text-light fw-bold'>Fitness Tracker</h3>
    <span className="navbar-brand mb-0 h1 text-danger fw-bold"><span className='fs-3'>Welcome Ganesh 😊...!!</span> <br /><p className='text-light fs-5'>Here is your fitness Summary</p></span>
       <form class="d-flex" role="search">
        <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
        <button class="btn btn-outline-success" type="submit">Search</button>
      </form>
  </nav>
 </>
  )
}

export default Navbar
