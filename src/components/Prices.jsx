// eslint-disable-next-line
import React, { useContext, useEffect, useRef, useState } from 'react'
import PriceContext from '../priceContext';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper, Typography,
  Button,
  Box,
  TextField,
} from "@mui/material";

import Backdrop from '@mui/material/Backdrop';
import Modal from '@mui/material/Modal';
import Fade from '@mui/material/Fade';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';
import EditDocumentIcon from '@mui/icons-material/EditDocument';

const Prices = () => {
  const context = useContext(PriceContext);
  const { prices, fetchPrices, addPrices, deletePrices, updatePrices } = context;
  
  const addRef = useRef(null);
  const editRef = useRef(null); 
  
  const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: "25%",
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
  };

  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [priceData, setPriceData] = useState({ item: "", price: 0 });
  const handleRef = () => {
    addRef.current.click();
  }
  
  const num = "-"

  const handleChange = (e) => {
    e.preventDefault();
    const { name, value } = e.target;
    setPriceData((prevData) => ({ ...prevData, [name]: value }));
    console.log(priceData);
  };

  const handleAddPrice = () => {
    console.log("Adding price:", priceData);
    addPrices(priceData);
    handleClose();
  }

  
  const style2 = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: "25%",
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
  };

  
  const [open2, setOpen2] = useState(false);
  const handleOpen2 = () => setOpen2(true);
  const handleClose2 = () => setOpen2(false);

  const [clickedPrice, setClickedPrice] = useState({});
  
  
  const handleChange2 = (e) => {
    e.preventDefault();
    const { name, value } = e.target;
    setClickedPrice((prevData) => ({ ...prevData, [name]: value }));
    console.log(clickedPrice);
  };
  
  const handleEditRef = (data) => {
    editRef.current.click();
    setClickedPrice(data);
  }

  const handleUpdatePrice = () => {
    updatePrices(clickedPrice._id, clickedPrice);
    handleClose2();
  };

  const deletePrice = async (id) => {
    deletePrices(id);
  }

  useEffect(() => {
    fetchPrices();
    // eslint-disable-next-line
  }, []);

  return (
    <>
    <Box sx={{display:"flex", justifyContent:"space-between", alignItems:"center", width:"80%",m:"auto"}}>
      <Typography variant="h5" color="initial">Price List</Typography>
      <Button variant="contained" endIcon={<AddIcon />} onClick={()=> handleRef()}>Add Price</Button>
    </Box>
    <Button sx={{display:"none"}} ref={addRef} onClick={handleOpen}>Open modal</Button>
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
            <Box component="form" autoComplete='off' onSubmit={(e) => {e.preventDefault(); handleAddPrice()}} sx={{display:"flex", flexDirection:"column", alignItems:"center"}}>
              <Typography variant="h6" sx={{ mb: 2 }}>Add Price</Typography>
              <TextField id="outlined-basic" label="Item" sx={{ mb: 2 }} name="item" variant="outlined" fullWidth onChange={(e) => handleChange(e)} required={true}/>
              <TextField id="outlined-basic" label="Price" sx={{ mb: 2 }} name="price" type='number' variant="outlined" fullWidth onChange={(e) => handleChange(e)} required={true}/>
              <Button variant="contained" type='submit' sx={{ pr: 2, pl: 2 }} >Add</Button>
            </Box>  
          </Box>
        </Fade>
      </Modal>

      {/* {Edit Modal} */}
      <Button sx={{display:"none"}} ref={editRef} onClick={handleOpen2}>Open modal</Button>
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
            <Box component="form" autoComplete='off' onSubmit={(e) => {e.preventDefault(); handleUpdatePrice()}} sx={{display:"flex", flexDirection:"column", alignItems:"center"}}>
              <Typography variant="h6" sx={{ mb: 2 }}>Edit Price</Typography>
              <TextField id="outlined-basic" label="Item" value={clickedPrice.item} sx={{ mb: 2 }} name="item" variant="outlined" fullWidth onChange={(e) => handleChange2(e)} required={true}/>
              <TextField id="outlined-basic" label="Price" value={clickedPrice.price} sx={{ mb: 2 }} name="price" type='number' variant="outlined" fullWidth onChange={(e) => handleChange2(e)} required={true}/>
              <Button variant="contained" type='submit' sx={{ pr: 2, pl: 2 }} >Update</Button>
            </Box>
          </Box>
        </Fade>
      </Modal>

        <Box sx={{mt:3}}>
          <TableContainer component={Paper} sx={{width:"85%",m:"auto"}}>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: "primary.main", }}>
                  <TableCell sx={{color:"white", fontWeight:"bold"}}>No.</TableCell>
                  <TableCell sx={{color:"white", fontWeight:"bold"}}>Item</TableCell>
                  <TableCell sx={{color:"white", fontWeight:"bold"}}>Price</TableCell>
                  <TableCell sx={{color:"white", fontWeight:"bold", width:"20px"}}></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {prices.map((row) => (
                  <TableRow
                    key={row._id}
                    hover // 👈 this makes the row hoverable
                  >
                    <TableCell>{num}</TableCell>
                    <TableCell>{row.item}</TableCell>
                    <TableCell>{row.price}</TableCell>
                    <TableCell sx={{display:"flex", justifyContent:"flex-end",width:"20px"}}>
                      <IconButton color='primary' onClick={() => handleEditRef(row)} ><EditDocumentIcon/></IconButton>
                      <IconButton color='error' onClick={() => deletePrice(row._id)}><DeleteIcon  /></IconButton>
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

export default Prices