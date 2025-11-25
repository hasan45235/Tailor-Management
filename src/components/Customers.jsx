import React, { useContext, useEffect, useState , useRef} from 'react'
import CustomerContext from '../customerContext'

import Backdrop from '@mui/material/Backdrop';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Fade from '@mui/material/Fade';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import PhoneIcon from '@mui/icons-material/Phone';

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Card,
  CardContent,
  Container,
} from "@mui/material";
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import TextField from '@mui/material/TextField';

const Customers = () => {
  
  // Context
  let context = useContext(CustomerContext);
  const { fetchCustomers , customers, fetchMeasurement, measurement, addCustomers, addMeasurement, updateCustomer, deleteCustomer, deleteMeasurement } = context;
  
  // UseRefs
  const customRef = useRef(null);
  const addRef = useRef(null);
  const addMeasureRef = useRef(null);
  const editRef = useRef(null);
  
  // Modal for Customer Details

  
  const [clickedCustom,setClickedCustom]= useState({})
  const [clickedMeasure,setClickedMeasure]= useState({})


  const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: '#f5f5f5',
  border: 'none',
  boxShadow: 24,
  p: 4,
  borderRadius: 2,
  };

  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

    const customerShow = (customer) =>{
      customRef.current.click();
      setClickedCustom(customer);
      measurement.map((measure)=>{
        if(customer._id === measure.customer){
          console.log(measure)
          setClickedMeasure(measure)
          setEditCustomerData({ name:customer.name, phone:customer.phone, address:customer.address, type:measure.type, chest:measure.chest, waist:measure.waist, hips:measure.hips, sleeve:measure.sleeve, armhole:measure.armhole, bicep:measure.bicep, wrist:measure.wrist, shoulder:measure.shoulder, neck:measure.neck, qameez_length:measure.qameez_length, bottom_length:measure.bottom_length, bottom_note:measure.bottom_note})
        }else{
          return;
        }
        
      })
    
    }

    

  // Modal for Add Customer
  
  const [customerData, setCustomerData] = useState({ name:"", diaryNo:"", phone:0, address:"" })
  
  const style2 = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform:'translate(-50%, -50%)',
  width: "60%",
  bgcolor:'#f5f5f5',
  border:'none',
  boxShadow:24,
  p: 2,
  borderRadius: 2,  
  };

  const handleAddCustomer = () =>{
    addMeasureRef.current.click();
  }
  
  const onChange2 = (e) =>{
    e.preventDefault();
    setCustomerData({...customerData, [e.target.name]: e.target.value})
    console.log(customerData);
  }

  const [open2, setOpen2] = useState(false);
  const handleOpen2 = () => setOpen2(true);
  const handleClose2 = () => setOpen2(false);

  // Modal for Add Measurements
  
  const [measureData, setMeasureData] = useState({ type: "", chest: "", waist: "", hips: "", sleeve: "", armhole: "", bicep: "", wrist: "", shoulder: "", neck: "", qameez_length: "", bottom_length: "", bottom_note: "" })

  const style3 = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: "80%",
  bgcolor: '#f5f5f5',
  border: 'none',
  boxShadow: 24,
  p: 4,
  borderRadius: 2,
  };

  const [open3, setOpen3] = useState(false);
  const handleOpen3 = () => setOpen3(true);
  const handleClose3 = () => setOpen3(false);
  
  const onChange = (e) =>{
    e.preventDefault();
    setMeasureData({...measureData, [e.target.name]: e.target.value})
    console.log(measureData);
  }

  const addCustomerAndMeasure = ()=>{
    console.log(measureData)
    console.log(customerData)
    handleClose2()
    addMeasurement(measureData)  
    addCustomers(customerData)
  }

  // Modal for Edit Customer & Measurements
  const [editCustomerData, setEditCustomerData] = useState({ name:"", phone:0, address:"",  type: "", chest: "", waist: "", hips: "", sleeve: "", armhole: "", bicep: "", wrist: "", shoulder: "", neck: "", qameez_length: "", bottom_length: "", bottom_note: ""  })

  const style4 = {
  position:'absolute',
  top: '50%',
  left: '50%',
  transform:'translate(-50%, -50%)',
  width:"90%",
  bgcolor:'#f5f5f5',
  border:'none',
  boxShadow:24,
  p:2,
  borderRadius:2,
  height:"100%",
  overflowY:"scroll",
  };


  const onChange3 = (e) =>{
    e.preventDefault();
    setEditCustomerData({...editCustomerData, [e.target.name]: e.target.value})
    console.log(editCustomerData);
  }

  
  const [open4, setOpen4] = useState(false);
  const handleOpen4 = () => setOpen4(true);
  const handleClose4 = () => setOpen4(false);

  const handleEdit = (customer) =>{
    editRef.current.click();
    console.log(editCustomerData)
  }
  
  const editCustomer = () =>{
    updateCustomer(clickedCustom._id, editCustomerData)
    handleClose4();
    handleClose();
  }

  const delCustomer = async (customer) =>{
    deleteCustomer(customer._id)
    deleteMeasurement(clickedMeasure._id)
    handleClose4();
    handleClose();  
  }

  useEffect(() => {
    fetchCustomers();
    fetchMeasurement();
    // eslint-disable-next-line
  }, []);

  
  const firstCapital =(word)=>{
    if(!word) return ""
    let newWord =  word.charAt(0).toUpperCase() + word.slice(1)
    return newWord
  }

  return (
    <>
      <Container sx={{m:"auto", width:"90%", mt:5,}}>
      <Box sx={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
        <Typography variant="h4" sx={{ my:3, fontWeight:"bold"}}>Customers</Typography>
        <Button variant="contained" color="primary" onClick={handleOpen2} endIcon={<AddIcon />}> Add Customer</Button>
      </Box>
      <TableContainer component={Paper} sx={{width:"100%", mb:5}}>
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: "primary.main", }}>
              <TableCell sx={{color:"white", fontWeight:"bold"}}>Diary No</TableCell>
              <TableCell sx={{color:"white", fontWeight:"bold"}}>Customer</TableCell>
              <TableCell sx={{color:"white", fontWeight:"bold"}}>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {customers.map((customer) => (
              <TableRow
                key={customer._id}
                hover // 👈 this makes the row hoverable
                onClick={() => customerShow(customer)}
              >
                <TableCell>{customer.diaryNo}</TableCell>
                <TableCell>{firstCapital(customer.name)}</TableCell>
                <TableCell>{firstCapital(customer.status)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      </Container>
      {/* Add Customer Modal */}
      <Button ref={addRef} sx={{display:"none"}} onClick={handleOpen2}>Open modal</Button>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={open2}
        onClose={handleClose2}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 500, 
          },
        }}
      >
        <Fade in={open2}>
          <Box sx={style2}>
            <Card component="form" autoComplete="off" sx={{p:5}} onSubmit={(e)=>{e.preventDefault(); handleAddCustomer();}}>
              <Typography variant="h5" sx={{fontWeight:"bold"}} >Add Customer</Typography>
              <Box sx={{mb:2,mt:4, display:"flex", gap:2}}>
                <TextField id="outlined-basic" label="Name" name='name' variant="outlined" onChange={(e)=>{onChange2(e)}} required sx={{flexGrow: 4}}/>
                <TextField id="outlined-basic" label="Diary No" name='diaryNo' variant="outlined" onChange={(e)=>{onChange2(e)}} required sx={{flexGrow: 1}}/>
              </Box>
              <Box sx={{mb:2,mt:4, display:"flex", gap:2}}>
              <TextField id="outlined-basic" type='number'  label="Phone" name='phone' variant="outlined" onChange={(e)=>{onChange2(e)}} required sx={{flexGrow: 1}}/>
              <TextField id="outlined-basic" label="Address" name='address' variant="outlined" onChange={(e)=>{onChange2(e)}}  sx={{flexGrow: 6}}/>
              </Box>
              <Button variant="contained" color="primary" type="submit" >Add</Button>
            </Card>
          </Box>
        </Fade>
      </Modal>

      {/* { Add Measurements Modal} */}
      <Button ref={addMeasureRef} sx={{display:"none"}} onClick={handleOpen3}>Open modal</Button>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={open3}
        onClose={handleClose3}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 500, 
          },
        }}
      >
        <Fade in={open3}>
          <Box sx={style3}>
            <Card component="form" autoComplete="off" sx={{p:5 }} onSubmit={(e)=>{e.preventDefault(); handleClose3(); addCustomerAndMeasure()}}>
              <Typography variant="h5" sx={{fontWeight:"bold", color:"primary.dark"}}>Add Measurements</Typography>
              <Box sx={{display:"flex", justifyContent:"space-between", alignItems:"center", mb:3}}>
              <TextField label="Type" name="type"  margin="normal" onChange={(e)=>{onChange(e)}} required/>
              <TextField label="Chest" name="chest" type="number"  margin="normal" onChange={(e)=>{onChange(e)}} required/>
              <TextField label="Waist" name="waist" type="number"  margin="normal" onChange={(e)=>{onChange(e)}} required/>
              <TextField label="Hips" name="hips" type="number"  margin="normal" onChange={(e)=>{onChange(e)}} required/>
              </Box>
              <Box sx={{display:"flex", justifyContent:"space-between", alignItems:"center", mb:3}}>
              <TextField label="Sleeve" name="sleeve" type="number"  margin="normal" onChange={(e)=>{onChange(e)}} required/>
              <TextField label="Armhole" name="armhole" type="number"  margin="normal" onChange={(e)=>{onChange(e)}} required/>
              <TextField label="Bicep" name="bicep" type="number"  margin="normal" onChange={(e)=>{onChange(e)}} />
              <TextField label="Wrist" name="wrist" type="number"  margin="normal" onChange={(e)=>{onChange(e)}} />
              </Box>
              <Box sx={{display:"flex", justifyContent:"space-between", alignItems:"center", mb:3}}>
              <TextField label="Shoulder" name="shoulder" type="number"  margin="normal" onChange={(e)=>{onChange(e)}} required/>
              <TextField label="Neck" name="neck" type="number"  margin="normal" onChange={(e)=>{onChange(e)}} required/>
              <TextField label="Top Length" name="qameez_length" type="number"  margin="normal" onChange={(e)=>{onChange(e)}} required/>
              <TextField label="Bottom Length" name="bottom_length" type="number"  margin="normal" onChange={(e)=>{onChange(e)}} />
              </Box>
              <TextField label="Bottom Note" name="bottom_note"  margin="normal" fullWidth onChange={(e)=>{onChange(e)}} /><br /><br />
              <Button variant="contained" color="primary" type="submit">Add Measurements</Button>
            </Card>
          </Box>
        </Fade>
      </Modal>
      
      <Button ref={editRef} sx={{display:"none"}} onClick={handleOpen4}>Open modal</Button>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={open4}
        onClose={handleClose4}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        sx={{m:5}}
        slotProps={{
          backdrop: {
            timeout: 500, 
          },
        }}
      >
        <Fade in={open4}>
          <Box sx={style4}>
            <Card component="form" autoComplete="off" sx={{p:5}} onSubmit={(e)=>{e.preventDefault();editCustomer();}}>
              <Typography variant="h5" sx={{fontWeight:"bold"}} >Edit Customer</Typography>
              <Box sx={{mb:2,mt:4, display:"flex", gap:2}}>
                <TextField id="outlined-basic" label="Name" value={editCustomerData.name} name='name' variant="outlined" onChange={(e)=>{onChange3(e)}} required sx={{flexGrow: 4}}/>
              </Box>
              <Box sx={{mb:2,mt:4, display:"flex", gap:2}}>
              <TextField id="outlined-basic" type='number'  label="Phone" value={editCustomerData.phone} name='phone' variant="outlined" onChange={(e)=>{onChange3(e)}} required sx={{flexGrow: 1}}/>
              <TextField id="outlined-basic" label="Address" value={editCustomerData.address} name='address' variant="outlined" onChange={(e)=>{onChange3(e)}}  sx={{flexGrow: 6}}/>
              </Box>
              <Typography variant="h5" sx={{fontWeight:"bold"}}>Add Measurements</Typography>
              <Box sx={{display:"flex", justifyContent:"space-between", alignItems:"center", mb:3}}>
              <TextField label="Type" name="type"  margin="normal" value={editCustomerData.type} onChange={(e)=>{onChange3(e)}} required/>
              <TextField label="Chest" name="chest" type="number"  margin="normal" value={editCustomerData.chest} onChange={(e)=>{onChange3(e)}} required/>
              <TextField label="Waist" name="waist" type="number"  margin="normal" value={editCustomerData.waist} onChange={(e)=>{onChange3(e)}} required/>
              <TextField label="Hips" name="hips" type="number"  margin="normal" value={editCustomerData.hips} onChange={(e)=>{onChange3(e)}} required/>
              </Box>
              <Box sx={{display:"flex", justifyContent:"space-between", alignItems:"center", mb:3}}>
              <TextField label="Sleeve" name="sleeve" type="number"  margin="normal" value={editCustomerData.sleeve} onChange={(e)=>{onChange3(e)}} required/>
              <TextField label="Armhole" name="armhole" type="number"  margin="normal" value={editCustomerData.armhole} onChange={(e)=>{  onChange3(e)}} required/>
              <TextField label="Bicep" name="bicep" type="number"  margin="normal" value={editCustomerData.bicep} onChange={(e)=>{onChange3(e)}} />
              <TextField label="Wrist" name="wrist" type="number"  margin="normal" value={editCustomerData.wrist} onChange={(e)=>{onChange3(e)}} />
              </Box>
              <Box sx={{display:"flex", justifyContent:"space-between", alignItems:"center", mb:3}}>
              <TextField label="Shoulder" name="shoulder" type="number"  margin="normal" value={editCustomerData.shoulder} onChange={(e)=>{onChange3(e)}} required/>
              <TextField label="Neck" name="neck" type="number"  margin="normal" value={editCustomerData.neck} onChange={(e)=>{onChange3(e)}} required/>
              <TextField label="Qameez Length" name="qameez_length" type="number"  margin="normal" value={editCustomerData.qameez_length} onChange={(e)=>{onChange3(e)}} required/>
              <TextField label="Bottom Length" name="bottom_length" type="number"  margin="normal" value={editCustomerData.bottom_length} onChange={(e)=>{onChange3(e)}} required/>
              </Box>
              <TextField label="Bottom Note" name="bottom_note"  margin="normal" fullWidth value={editCustomerData.bottom_note} onChange={(e)=>{onChange3(e)}} /><br /><br />
              <Button variant="contained" color="primary" sx={{display:"flex",justifyContent:"flex-end"}} type="submit" >Done</Button>
            </Card>
          </Box>
        </Fade>
      </Modal>

      {/* Customer Details Modal */}
      <Button ref={customRef} sx={{display:"none"}} onClick={handleOpen}>Open modal</Button>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={open}
        onClose={handleClose}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 500, 
          },
        }}
      >
        <Fade in={open}>
          <Box sx={style}>
            <Card>
              <CardContent >
                <Box sx={{display:"flex",justifyContent:"space-between"}}>
                  <Typography variant="h6">Customer Details</Typography>
                  <Typography variant="body1">{clickedCustom.diaryNo}</Typography>
                </Box><hr />
                <Typography variant="h6" sx={{fontWeight:"bold"}}>{firstCapital(clickedCustom.name)}</Typography>
                <Typography variant="body1" sx={{ fontSize: 15 }}><PhoneIcon color='action' sx={{ fontSize: 17 }}/> { clickedCustom.phone}</Typography>
                <Typography variant="body1">Status: {firstCapital(clickedCustom.status)}</Typography>
                <Typography variant="h6" sx={{fontWeight:"bold"}}>Measurements:</Typography>
                <Box key={clickedMeasure._id} sx={{display:"flex",gap:5}}>
                <Box>  
                <Typography variant="body1" >Chest: {clickedMeasure?.chest}</Typography>
                <Typography variant="body1" >Waist: {clickedMeasure?.waist}</Typography>
                <Typography variant="body1" >Hips: {clickedMeasure?.hips}</Typography>
                <Typography variant="body1" >Qameez Length: {clickedMeasure?.qameez_length}</Typography>
                <Typography variant="body1" >Bottom Length: {clickedMeasure?.bottom_length}</Typography>
                <Typography variant="body1" >Sleeve: {clickedMeasure?.sleeve}</Typography>
                </Box>
                <Box>
                <Typography variant="body1" >Armhole: {clickedMeasure?.armhole}</Typography>
                <Typography variant="body1" >Shoulder: {clickedMeasure?.shoulder}</Typography>
                <Typography variant="body1" >Neck: {clickedMeasure?.neck}</Typography>
                <Typography variant="body1" >Bicep: {clickedMeasure?.bicep}</Typography>
                <Typography variant="body1" >Wrist: {clickedMeasure?.wrist}</Typography>
                </Box>
                </Box>
              </CardContent>
              <Box sx={{display:"flex", justifyContent:"flex-end", mb:2}}>
                <Button startIcon={<EditIcon />} onClick={() => handleEdit(clickedCustom)} sx={{m:2}}>Edit</Button>
                <Button startIcon={<DeleteIcon />} onClick={() => delCustomer(clickedCustom)} sx={{m:2, color:"red","&:hover": { bgcolor: "#fcf5f5" }}}>Delete</Button>
              </Box>
            </Card>
          </Box>
        </Fade>
      </Modal>
    </>
  )
}

export default Customers