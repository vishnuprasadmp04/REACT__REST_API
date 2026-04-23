import React from 'react'

function ViewMore({employee}) {
    console.log(employee)
    return (
        <>
            {/* modal */}
            <button type="button" className="btn btn-primary" data-bs-toggle="modal" data-bs-target={`#modal-${employee?.id}`}>
                More Details
            </button>

            <div className="modal fade" id={`modal-${employee?.id}`} tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="exampleModalLabel">{employee?.name}</h1>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <div className='d-flex justify-content-center'>
                                <img src={employee?.picture} 
                                alt="" className='rounded-circle' width={'200px'} height={'200px'} />
                            </div>
                                <h3 className='text-center'>Batch: {employee?.salary}</h3>
                                <h3 className='text-center'>Email:{employee?.email}</h3>
                                <h3 className='text-center'>Age:{employee?.age}</h3>

                        </div>
                       
                    </div>
                </div>
            </div>

        </>
    )
}

export default ViewMore