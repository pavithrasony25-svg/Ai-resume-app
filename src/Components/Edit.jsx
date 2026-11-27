
import React from 'react'
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { MdEditSquare } from 'react-icons/md'
import {
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from '@mui/material';
import Button from '@mui/material/Button';
import jobRole from '../assets/jobRole.json'
import { FaXmark } from 'react-icons/fa6';
import { useRef } from 'react';
import { toast } from 'react-toastify';
import { ToastContainer } from 'react-toastify';
import { editResumeAPI } from '../services/allAPI';
const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600,
  maxHeight: '90vh',
  overflowY: 'auto',
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

function Edit({ resumeDetails, setResumeDetails }) {

  const [open, setOpen] = React.useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const skillRef=useRef()

  const addSkills = (skill) => {
  if (skill) {
    if (resumeDetails?.skills?.map(item => item.toLowerCase()).includes(skill.toLowerCase())) {
      toast.warning("Given skill already exists. Add another one")
    }
    else {
      setResumeDetails({
        ...resumeDetails,
        skills: [...(resumeDetails?.skills || []), skill]
      })
      toast.success("Skill added successfully")
    }

    skillRef.current.value = ""
  }
  else {
    toast.info("Please input a skill")
  }
}
const removeSkill=(skill)=>{
  setResumeDetails({...resumeDetails,skills:resumeDetails.skills.filter(item=>item!=skill)})
}

const handleUpdateResume=async ()=>
{
 const{fullName,
    location,
    job,
    email,
    phone,
    linkedin,
    github,
    degree,
    college,
    year,
    skills,
    summary}=resumeDetails
  if(fullName && job && email && phone && linkedin && github && degree && college && year && skills && summary)
  {
const response=await editResumeAPI(resumeDetails.id,resumeDetails)
{
  if(response.status==200)
  {
    toast.success("resume updated")
    setTimeout(()=>
    {
      handleClose()
    },2000)
  }
  else
  {
    toast.info("Please fill form completely")
  }
}
  }
}
  return (
    <div>

      <button
        onClick={handleOpen}
        style={{ color: '#714a2f' }}
        className='btn'
      >
        <MdEditSquare className='fs-3' /> Edit CV
      </button>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
      >

        <Box sx={style}>

          <Typography id="modal-modal-title" variant="h6" component="h2">
            Edit Resume Details
          </Typography>

          <Box sx={{ mt: 2 }}>

            {/* Personal Details */}

            <div>

              <h3>Personal Details</h3>

              <div className="p-3 row">

                <TextField
                  label="Full Name"
                  variant="standard"
                  value={resumeDetails.fullName || ''}
                  onChange={(e) => setResumeDetails({
                    ...resumeDetails,
                    fullName: e.target.value
                  })}
                />

                <TextField
                  label="Location"
                  variant="standard"
                  value={resumeDetails.location || ''}
                  onChange={(e) => setResumeDetails({
                    ...resumeDetails,
                    location: e.target.value
                  })}
                />

                <FormControl variant="standard">

                  <InputLabel id="job-label">
                    Choose Job Title
                  </InputLabel>

                  <Select
                    labelId="job-label"
                    value={resumeDetails.job || ''}
                    onChange={(e) => setResumeDetails({
                      ...resumeDetails,
                      job: e.target.value
                    })}
                  >

                    {jobRole.jobRoles.map(job => (
                      <MenuItem key={job} value={job}>
                        {job}
                      </MenuItem>
                    ))}

                  </Select>

                </FormControl>

              </div>

            </div>

            {/* Contact Details */}

            <div>

              <h3>Contact Details</h3>

              <div className="p-3 row">

                <TextField
                  label="Email"
                  variant="standard"
                  value={resumeDetails.email || ''}
                  onChange={(e) => setResumeDetails({
                    ...resumeDetails,
                    email: e.target.value
                  })}
                />

                <TextField
                  label="Contact Number"
                  variant="standard"
                  value={resumeDetails.phone || ''}
                  onChange={(e) => setResumeDetails({
                    ...resumeDetails,
                    phone: e.target.value
                  })}
                />

                <TextField
                  label="Linkedin Link"
                  variant="standard"
                  value={resumeDetails.linkedin || ''}
                  onChange={(e) => setResumeDetails({
                    ...resumeDetails,
                    linkedin: e.target.value
                  })}
                />

                <TextField
                  label="Github Link"
                  variant="standard"
                  value={resumeDetails.github || ''}
                  onChange={(e) => setResumeDetails({
                    ...resumeDetails,
                    github: e.target.value
                  })}
                />

              </div>

            </div>

            {/* Educational Details */}

            <div>

              <h3>Educational Details</h3>

              <div className="p-3 row">

                <TextField
                  label="Bachelor's Degree"
                  variant="standard"
                  value={resumeDetails.degree || ''}
                  onChange={(e) => setResumeDetails({
                    ...resumeDetails,
                    degree: e.target.value
                  })}
                />

                <TextField
                  label="College/University Name"
                  variant="standard"
                  value={resumeDetails.college || ''}
                  onChange={(e) => setResumeDetails({
                    ...resumeDetails,
                    college: e.target.value
                  })}
                />

                <TextField
                  label="Year of Graduation"
                  variant="standard"
                  value={resumeDetails.year || ''}
                  onChange={(e) => setResumeDetails({
                    ...resumeDetails,
                    year: e.target.value
                  })}
                />

              </div>

            </div>
{/* skills */}

<div>
  <h3>Skills</h3>
  <div className="p-3 d-flex">
    <input ref={skillRef} type="text" placeholder="add new skill" className='form-control'/>
    <Button onClick={()=>addSkills(skillRef.current.value)} style={{color:'#714a2f'}}>Add</Button>
   
  </div>
  <h6>Added skills:</h6>
  <div className='p-3 d-flex justify-content-between flex-wrap'>
    {resumeDetails?.skills?.map(skill=>(
 <Button onClick={()=>removeSkill(skill)} variant='contained' sx={{backgroundColor:'#b19596'}}
    className='my-1'>{skill} <FaXmark className='ms-2'/></Button>
    ))}
   
  </div>
</div>

{/* summary */}
<div>
  <h3>Summary</h3>
  <div className="p-3 row">
    <TextField id="standard-basic-degree" label="Bachelors degree" multuline variant='standard' onChange={e=>setResumeDetails({...resumeDetails,summary:e.target.value})} value={resumeDetails.summary}></TextField>
  </div>
</div>
<Button onClick={handleUpdateResume} className='btn btn-light' style={{color:'#714a2f'}}>Update</Button>
          </Box>

          {/* Close Button */}

          <div className="d-flex justify-content-end mt-3">

            <button
              className="btn btn-secondary"
              onClick={handleClose}
            >
              Close
            </button>

          </div>

        </Box>

      </Modal>

    </div>
  )
}

export default Edit
