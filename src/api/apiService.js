import axiosInstance from "./axiosInstance";

const apiService=async(httpMethod,URL,reqBody)=>{
    const reqConfiq=
    {
        method:httpMethod,
        url:URL,
        data:reqBody
}
try{
    const response=await axiosInstance(reqConfiq)
    return response
}
catch(err)
{
    throw err
}
}
export default apiService