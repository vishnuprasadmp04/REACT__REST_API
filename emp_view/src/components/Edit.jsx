import React, { useState, useEffect, useRef } from 'react'

import { updateEmployeeApi } from '../services/allApis'

function EditEmployee({ employee, refreshData }) {
    const [preview, setPreview] = useState("")
    const closeBtnRef = useRef(null)

    const [employeeData, setEmployeeData] = useState({
        name: employee?.name || "", 
        age: employee?.age || "", 
        email: employee?.email || "", 
        salary: employee?.salary || "", 
        picture: employee?.picture || ""
    })

    // Update state if employee prop changes
    useEffect(() => {
        setEmployeeData({
            name: employee?.name || "", 
            age: employee?.age || "", 
            email: employee?.email || "", 
            salary: employee?.salary || "", 
            picture: employee?.picture || ""
        })
        setPreview("")
    }, [employee])

    const handleFileUpload = (e) => {
        const file = e.target.files[0]
        if (file) {
            setEmployeeData({ ...employeeData, picture: file })
            const fileUrl = URL.createObjectURL(file)
            setPreview(fileUrl)
        }
    }

    const handlesubmit = async () => {
        const { name, age, email, salary, picture } = employeeData
        if (!name || !age || !email || !salary || !picture) {
            alert("Enter valid inputs")
        }
        else {
            const formData = new FormData()
            formData.append("name", name)
            formData.append("age", age)
            formData.append("email", email)
            formData.append("salary", salary)

            // Only append picture to formData if it's a new File being explicitly uploaded
            if (preview) {
                formData.append("picture", picture)
            }
            
            const response = await updateEmployeeApi(employee.id, formData)
            
            if (response.status === 200) {
                alert("Employee details updated ")
                // close modal
                if (closeBtnRef.current) {
                    closeBtnRef.current.click()
                }
                if (refreshData) {
                    refreshData()
                }
            }
            else {
                alert("Employee update went wrong: " + JSON.stringify(response.data))
            }
        }
    }

    return (
        <>
            {/* modal */}
            <button type="button" className="btn btn-warning mx-2" data-bs-toggle="modal" data-bs-target={`#editModal-${employee?.id}`}>
                Edit
            </button>

            <div className="modal fade" id={`editModal-${employee?.id}`} tabIndex="-1" aria-labelledby={`editModalLabel-${employee?.id}`} aria-hidden="true">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="container-fluid d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
                            <div className="w-100 border shadow p-3">
                                <div className="d-flex justify-content-between">
                                    <h2 className='text-center'>Edit Employee Details</h2>
                                    <button ref={closeBtnRef} type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                </div>
                                <label htmlFor={`inpfileEdit-${employee?.id}`} className='d-flex justify-content-center border mt-3 mb-3'>
                                    <img src={preview ? preview : employeeData.picture}
                                        alt="no-image" className='rounded-circle' width={'200px'} height={'200px'} />
                                    <input type="file" name='' style={{ display: 'none' }} id={`inpfileEdit-${employee?.id}`} onChange={(e) => { handleFileUpload(e) }} />
                                </label>

                                <input type='text' placeholder='name' value={employeeData.name} onChange={(e) => { setEmployeeData({ ...employeeData, name: e.target.value }) }} className='form-control mb-3' />
                                <input type='text' placeholder='age' value={employeeData.age} onChange={(e) => { setEmployeeData({ ...employeeData, age: e.target.value }) }} className='form-control mb-3' />
                                <input type='text' placeholder='Email' value={employeeData.email} onChange={(e) => { setEmployeeData({ ...employeeData, email: e.target.value }) }} className='form-control mb-3' />
                                <input type='text' placeholder='salary' value={employeeData.salary} onChange={(e) => { setEmployeeData({ ...employeeData, salary: e.target.value }) }} className='form-control mb-3' />

                                <div className='d-flex justify-content-between mt-4'>
                                    <button className="btn btn-success" onClick={handlesubmit}>Update</button>
                                    <button type="button" className="btn btn-danger" data-bs-dismiss="modal">Cancel</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default EditEmployee