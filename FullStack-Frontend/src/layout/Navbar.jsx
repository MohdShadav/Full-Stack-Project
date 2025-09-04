import React from 'react'
import { Link } from 'react-router';

export default function Navbar() {
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary fixed-top custom-navbar">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">Full Stack developer</Link>
          <button className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          ata-bs-target="#navbarSupportedContent" 
          aria-controls="navbarSupportedContent"
           aria-expanded="false" 
           aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <Link className='btn btn-outline-light' to='/adduser'>Add user</Link>
          </div>
      </nav>
    </div>

              )
            }