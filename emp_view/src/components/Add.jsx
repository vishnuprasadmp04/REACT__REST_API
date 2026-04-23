import React from 'react'
import { useState, useRef } from 'react'
import { addEmployeeApi } from '../services/allApis'

function AddEmployee({ refreshData }) {
    const [formData, setFormData] = useState({
        name: "", age: "", email: "", salary: "", picture: ""
    })

    const [preview, setPreview] = useState("")
    const closeBtnRef = useRef(null)

    const handleFileUpload = (e) => {
        const file = e.target.files[0]
        setFormData({ ...formData, picture: file })
        const fileUrl = URL.createObjectURL(file)
        setPreview(fileUrl)
    }

    const handleSubmit = async () => {
        console.log(formData)

        const { name, age, email, salary, picture } = formData
        if (!name || !age || !email || !salary || !picture) {
            alert("invalid input")
        }
        else {
            const employeeData = new FormData()
            employeeData.append("name", name)
            employeeData.append("age", age)
            employeeData.append("email", email)
            employeeData.append("salary", salary)
            employeeData.append("picture", picture)
            const response = await addEmployeeApi(employeeData)
            console.log(response)
            if (response.status === 201) {
                alert("Employee added successfully")

                setPreview("")
                setFormData({ name: "", age: "", email: "", salary: "", picture: "" })
                
                // close modal
                if (closeBtnRef.current) {
                    closeBtnRef.current.click();
                }

                // refresh list
                if (refreshData) {
                    refreshData()
                }
            }
            else {
                alert("Failed to add Employee: " + JSON.stringify(response.data))
            }
        }
    }

    return (
        <>
            {/* modal */}
            <button type="button" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#addModal">
                Add Employee
            </button>

            <div className="modal fade" id="addModal" tabIndex="-1" aria-labelledby="addModalLabel" aria-hidden="true">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="container-fluid d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
                            <div className="w-100 border shadow p-3">
                                <div className="d-flex justify-content-between">
                                     <h2 className='text-center'>Add Employee Details</h2>
                                     <button ref={closeBtnRef} type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                </div>

                                <label htmlFor="inpfileAdd" className='d-flex justify-content-center border mt-3 mb-3'>
                                    <img
                                        src={preview ? preview : "https://i.pinimg.com/736x/93/30/5b/93305b19331bdab3c3298dcda54f5a4f.jpg"}
                                        alt="no-image"
                                        className='rounded-circle'
                                        width={'200px'}
                                        height={'200px'}
                                    />
                                    <input
                                        type="file"
                                        onChange={handleFileUpload}
                                        style={{ display: 'none' }}
                                        id='inpfileAdd'
                                    />
                                </label>

                                <input type='text' placeholder='name' value={formData.name} onChange={(e) => { setFormData({ ...formData, name: e.target.value }) }} className='form-control mb-3' />
                                <input type='text' placeholder='age' value={formData.age} onChange={(e) => { setFormData({ ...formData, age: e.target.value }) }} className='form-control mb-3' />
                                <input type='text' placeholder='Email' value={formData.email} onChange={(e) => { setFormData({ ...formData, email: e.target.value }) }} className='form-control mb-3' />
                                <input type='text' placeholder='salary' value={formData.salary} onChange={(e) => { setFormData({ ...formData, salary: e.target.value }) }} className='form-control mb-3' />

                                <div className='d-flex justify-content-between mt-4'>
                                    <button className="btn btn-success" onClick={handleSubmit}>Submit</button>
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

export default AddEmployee