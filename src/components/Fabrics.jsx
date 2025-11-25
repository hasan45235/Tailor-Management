import React, { useContext, useEffect, useRef, useState } from 'react'
import FabricContext from '../fabricContext';
import AddIcon from '@mui/icons-material/Add';
import Backdrop from '@mui/material/Backdrop';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Fade from '@mui/material/Fade';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import EditDocumentIcon from '@mui/icons-material/EditDocument';
import DeleteIcon from '@mui/icons-material/Delete';

import { Paper,  Card, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton } from '@mui/material';

const Fabrics = () => {
  
  const context = useContext(FabricContext);
  const { fabrics, fetchFabrics, addFabrics, deleteFabrics, editFabrics } = context;

  const addRef = useRef(null)
  
  const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: "60%",
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

  let arrColor = ['white','black','brown','grey','Navy Blue']

  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const addModal = () =>{
    addRef.current.click()
  }

  const [fabricData,setFabricData] = useState({name:"",color:"",sku:"",price:0,stock:0})

  const [fabricEditData,setFabricEditData] = useState({name:"",color:"",sku:"",price:0,stock:0,_id:""})

  const onChange = (e) => {
    e.preventDefault();
    setFabricData({...fabricData, [e.target.name]: e.target.value})
  }

  const addFabric = () => {
    addFabrics(fabricData)
    handleClose()
  }

  const editRef = useRef(null)

  const handleEditRef = (fabric) => {
    editRef.current.click()
    setFabricEditData(fabric)
  }

  
  const style2 = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: "60%",
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

  
  const [open2, setOpen2] = useState(false);
  const handleOpen2 = () => setOpen2(true);
  const handleClose2 = () => setOpen2(false);

  const onChange2 = (e) =>{
    e.preventDefault()
    setFabricEditData({...fabricEditData, [e.target.name]: e.target.value})
  }

  const editFabric = () => {
    editFabrics(fabricEditData._id,fabricEditData)
    handleClose2()
  }

  const deleteFabric = (id) => {
    deleteFabrics(id)
  }

  useEffect(() => {
    fetchFabrics();
  }, [])

  return (
    <>
      <Box sx={{display:"flex",alignItems:"center",justifyContent:"space-around"}}>
        <Box component="h2">Fabrics</Box>
        <Button variant="contained" onClick={()=>{addModal()}}  endIcon={<AddIcon />}>
        Add
        </Button>
      </Box>
      <Box>
        <Button ref={addRef} sx={{display:"none"}} onClick={handleOpen}>Open modal</Button>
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
            <Card component="form" autoComplete="off" sx={{p:5}} onSubmit={(e)=> (e.preventDefault(), addFabric())}>
              <Typography variant="h5" sx={{fontWeight:"bold"}} >Add Fabrics</Typography>
              <Box sx={{mb:2,mt:4, display:"flex", gap:2}}>
                <TextField id="outlined-basic" label="Name" name='name' variant="outlined" onChange={(e)=>onChange(e)} required sx={{flexGrow: 4}}/>
                <TextField id="outlined-basic" label="Color" name='color' variant="outlined" onChange={(e)=>onChange(e)} required sx={{flexGrow: 4}}/>
                {/* <Autocomplete disablePortal options={arrColor} sx={{ width: 300 }} renderInput={(params) => <TextField {...params} label="Color" />}/> */}
              </Box>
              <Box sx={{mb:2,mt:4, display:"flex", gap:2}}>
              <TextField id="outlined-basic"   label="Sku" name='sku' variant="outlined" onChange={(e)=>onChange(e)} required sx={{flexGrow: 1}}/>
              <TextField id="outlined-basic" type='number' label="Price" name='price' variant="outlined" required onChange={(e)=>onChange(e)} sx={{flexGrow: 6}}/>
              <TextField id="outlined-basic" type='number' label="Stock" name='stock' variant="outlined" required onChange={(e)=>onChange(e)} sx={{flexGrow: 6}}/>
              </Box>
              <Button variant="contained" color="primary" type="submit" >Add</Button>
            </Card>
          </Box>
        </Fade>
      </Modal>
      </Box>
      <Box>
        <Button ref={editRef} sx={{display:"none"}} onClick={handleOpen2}>Open modal</Button>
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
            <Card component="form" autoComplete="off" sx={{p:5}} onSubmit={(e)=> (e.preventDefault(), editFabric())}>
              <Typography variant="h5" sx={{fontWeight:"bold"}} >Edit Fabrics</Typography>
              <Box sx={{mb:2,mt:4, display:"flex", gap:2}}>
                <TextField id="outlined-basic" label="Name" name='name' variant="outlined" value={fabricEditData.name} onChange={(e)=>onChange2(e)} required sx={{flexGrow: 4}}/>
                <TextField id="outlined-basic" label="Color" name='color' variant="outlined" value={fabricEditData.color} onChange={(e)=>onChange2(e)} required sx={{flexGrow: 4}}/>
                {/* <Autocomplete disablePortal options={arrColor} sx={{ width: 300 }} renderInput={(params) => <TextField {...params} label="Color" />}/> */}
              </Box>
              <Box sx={{mb:2,mt:4, display:"flex", gap:2}}>
              <TextField id="outlined-basic"   label="Sku" name='sku' variant="outlined" value={fabricEditData.sku} onChange={(e)=>onChange2(e)} required sx={{flexGrow: 1}}/>
              <TextField id="outlined-basic" type='number' label="Price" name='price' variant="outlined" value={fabricEditData.price} required onChange={(e)=>onChange2(e)} sx={{flexGrow: 6}}/>
              <TextField id="outlined-basic" type='number' label="Stock" name='stock' variant="outlined" value={fabricEditData.stock} required onChange={(e)=>onChange2(e)} sx={{flexGrow: 6}}/>
              </Box>
              <Button variant="contained" color="primary" type="submit" >Done</Button>
            </Card>
          </Box>
        </Fade>
      </Modal>
      </Box>
      <Box>
        <TableContainer component={Paper} sx={{width:"100%", mb:5}}>
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: "primary.main", }}>
              <TableCell sx={{color:"white", fontWeight:"bold"}}>No.</TableCell>
              <TableCell sx={{color:"white", fontWeight:"bold"}}>Name</TableCell>
              <TableCell sx={{color:"white", fontWeight:"bold"}}>Color</TableCell>
              <TableCell sx={{color:"white", fontWeight:"bold"}}>Sku</TableCell>
              <TableCell sx={{color:"white", fontWeight:"bold"}}>Price</TableCell>
              <TableCell sx={{color:"white", fontWeight:"bold"}}>Availibity</TableCell>
              <TableCell></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {fabrics.map((fabric) => (
              <TableRow
                key={fabric._id}
                hover // 👈 this makes the row hoverable
              >
                <TableCell>{"-"}</TableCell>
                <TableCell>{fabric.name}</TableCell>
                <TableCell>{fabric.color}</TableCell>
                <TableCell>{fabric.sku}</TableCell>
                <TableCell>{fabric.price}</TableCell>
                <TableCell sx={fabric.stock <= 0 ? {color:"red"}:{color:"green"}}>{fabric.stock <= 0 ? "Out of Stock":"In Stock"}</TableCell>
                <TableCell sx={{display:"flex", justifyContent:"flex-end",width:"20px"}}>
                  <IconButton color='primary' onClick={() => handleEditRef(fabric)} ><EditDocumentIcon/></IconButton>
                  <IconButton color='error' onClick={() => deleteFabric(fabric._id)}><DeleteIcon  /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      </Box>
    </>
  )
}

export default Fabrics