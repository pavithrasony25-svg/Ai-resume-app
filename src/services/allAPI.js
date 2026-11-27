import apiService from "../api/apiService";

//saveResumeAPI called by userinputs component when finish button clicked

export const savedResumeAPI=async(resumeDetails)=>{
    return await apiService('POST','/resumes',resumeDetails)
}

//getResumeAPI -called by view component when view component loaded

export const getResumeAPI=async(resumeId)=>{
    return await apiService('GET',`/resumes/${resumeId}`,{})
}
// getAllResumeAPI-called by all resumes component when component loaded

export const getAllResumeAPI=async()=>{
    return await apiService('GET',`/resumes`,{})
}
 //deleteresumeapi called by all resumes componet when delete button clicked
export const deleteResumeAPI=async(resumeId)=>{
    return await apiService('DELETE',`/resumes/${resumeId}`,{})
}


export const editResumeAPI=async(resumeId,resumeDetails)=>{
    return await apiService('PUT',`/resumes/${resumeId}`,resumeDetails)
}
//downloadresumeapi-called by viewcomponet when download button clciked
export const downloadResumeAPI=async(resumeDetails)=>
{
    return await apiService('POST',`./downloads`,resumeDetails)
}
export const getAllDownloadsResumeAPI=async()=>
{
    return await apiService('GET',`/downloads`,{})
}
