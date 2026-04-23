import axios from "axios"

const commonApi=async(reqUrl,reqMethod,reqBody,reqHeader)=>{
    const config={
        url:reqUrl,
        method:reqMethod,
        data:reqBody,
        headers:reqHeader?reqHeader:{"Content-Type":"application/json"}
    }
    return await axios(config)
}

export default commonApi