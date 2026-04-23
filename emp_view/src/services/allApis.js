import base_url from "./base_url";
import commonApi from "./commonApi";

//fetch employees

export const getEmployeeApi=async()=>{
    return await commonApi(`${base_url}/employee/`,"GET",{},"")
}

export const addEmployeeApi=async(data) => {
    const header={
        "Content-Type":"multipart/form-data"
    }
    return await commonApi(`${base_url}/employee/`,'POST',data,header)
}

export const deleteEmployeeApi=async(id)=>{
    return await commonApi(`${base_url}/employee/${id}/`,"DELETE",{},"")
}

//GET EMPLOYEE BY ID
export const getEmployeeByIdApi=async(id)=>{
    return await commonApi(`${base_url}/employee/${id}/`,"GET",{},"")
}


export const updateEmployeeApi=async(id,data)=>{
    const header={
        "Content-Type":"multipart/form-data"
    }   
    return await commonApi(`${base_url}/employee/${id}/`,"PATCH",data,header)}