
import React, { useEffect, useState, useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { FaFileDownload } from 'react-icons/fa'
import { AiFillBackward } from 'react-icons/ai'
import Preview from '../Components/Preview'
import Edit from '../Components/Edit'
import { downloadResumeAPI, getResumeAPI } from '../services/allAPI'
import html2canvas from 'html2canvas'
import {jsPDF} from 'jspdf'

function View() {

  const { id } = useParams()
  const previewRef = useRef()

  const [resume, setResume] = useState({})

  const viewResume = async () => {
    const result = await getResumeAPI(id)

    console.log(result)

    if (result.status == 200) {
      setResume(result.data)
    }
  }

  useEffect(() => {
    viewResume()
  }, [id])

 const downloadCV=async()=>{
    const previewTag=previewRef.current
    // console.log(previewTag)
    const canvas=await html2canvas(previewTag)
    // console.log(canvas)
    canvas.toBlob(async(imgFile)=>{
      // create a formData to send a file via API
      const formData =new FormData()
      formData.append("file",imgFile)
      formData.append("upload_preset","resume")
      // generate resume image using cloudinary api
      const result=await fetch('https://api.cloudinary.com/v1_1/rya315or/auto/upload',{
        method:'POST',
        body:formData
      })
      const serverData=await result.json()
      console.log(serverData);
      const url=serverData.secure_url
      console.log(url);
       generatePDF(url)
    })
  }

  const generatePDF=async(resumeImg)=>{
    const pdf=new jsPDF()
    const imgWidth=pdf.internal.pageSize.getWidth()
    const imgHeight=pdf.internal.pageSize.getHeight()
pdf.addImage(resumeImg,'PNG',0,0,imgWidth,imgHeight)
//api call to upload details to jsonserver

const today=new Date()
const timeStamp=`${today.toLocaleDateString()},${today.toLocaleTimeString()}`
console.log(timeStamp)
//api call
const result=await downloadResumeAPI({timeStamp,resumeImg,resumeId:resume.id,jobRole:resume.job})
console.log(result);
if(result.status==201){
  //download pdf
  pdf.save(`${resume.fullName}-cv.pdf`)
}
  }

  return (
    <>
      <div className='container my-5'>
        <div className='row'>

          <div className='col-lg-2'></div>

          <div className='col-lg-8'>

            <div className='d-flex justify-content-center align-items-center'>

              <button
                onClick={downloadCV}
                style={{ color: '#714a2f' }}
                className='btn me-2'
              >
                <FaFileDownload className='fs-5' /> Download CV
              </button>

              <Edit resumeDetails={resume} setResumeDetails={setResume} />

              <Link
                to={'/form'}
                style={{ color: '#714a2f' }}
                className='btn'
              >
                <AiFillBackward className='fs-3' /> Home
              </Link>

            </div>

            <div ref={previewRef} className='p-5'>
              <Preview resumeDetails={resume} />
            </div>

          </div>

          <div className='col-lg-2'></div>

        </div>
      </div>
    </>
  )
}

export default View
