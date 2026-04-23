import React from 'react'
import { Link } from 'react-router-dom'

function Home() {

    const styleValue = {
        minHeight: '100vh',
        backgroundImage: "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f')",
        backgroundSize: 'cover'
    }

    return (
        <>
            <div style={styleValue} className='container-fluid d-flex justify-content-center align-items-center'>
                <div className="w-50 border shadow p-3 bg-light">
                    <h1 className="text-center">CRUD App</h1>
                    <div className="text-center">
                        <Link className='btn btn-info' to={'/list'}>Go to Employee list </Link>
                    </div>
                </div>

            </div>
        </>

    )
}

export default Home