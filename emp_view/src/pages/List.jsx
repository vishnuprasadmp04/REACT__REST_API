import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { Link } from 'react-router-dom'
import { getEmployeeApi, deleteEmployeeApi } from '../services/allApis'
import Viewmore from '../components/Viewmore'
import Add from '../components/Add'
import Edit from '../components/Edit'
function List() {

  const [employeeList, setEmployeeList] = useState([])

  useEffect(() => {
    getData()
  }, [])

  const getData = async () => {
    try {
      const response = await getEmployeeApi()
      if (response && response.status === 200) {
        // Prevent map() crashing if response.data is somehow not a typical array
        if (Array.isArray(response.data)) {
          setEmployeeList(response.data)
        } else if (response.data && Array.isArray(response.data.data)) {
          setEmployeeList(response.data.data)
        } else if (response.data && Array.isArray(response.data.results)) {
          setEmployeeList(response.data.results)
        } else {
          setEmployeeList([])
        }
      } else {
        console.error("Failed to fetch:", response)
      }
    } catch (err) {
      console.error("API error:", err)
    }
  }

  const deleteEmployee = async (id) => {
    const response = await deleteEmployeeApi(id)
    console.log(response)
    if (response.status === 204) {
      getData()
    }
    else {
      alert("Failed to delete employee")
    }
  }

  return (

    <>
      <Header />

      <div style={{ minHeight: '70vh' }} className='p-2'>

        <div className="d-flex justify-content-between mb-3">
          <h2>Added Employees</h2>
          <Add refreshData={getData} />
        </div>

        {
          employeeList?.length > 0 ?
            <table className='table table-bordred'>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Salary</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {
                  employeeList?.map(item => (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td>{item.name}</td>
                      <td>{item.age}</td>
                      <td>{item.salary}</td>
                      <td>
                        <Viewmore employee={item} />
                        <Edit employee={item} refreshData={getData} />
                        <button className="btn btn-danger mx-2" onClick={() => { deleteEmployee(item.id) }}>Delete</button>
                      </td>
                    </tr>
                  ))
                }
              </tbody>
            </table>
            :
            <div className='container-fluid p-5'>
              <h2 className="text-center">Employee Data Unavailable..!</h2>
            </div>
        }

      </div>

      <Footer />
    </>
  )
}

export default List