import { useState } from "react";
import FabricContext from "./fabricContext";

const FabricState = (props) => {

    const API = "http://localhost:5000/fabrics";

    const [fabrics, setFabrics] = useState([]);
    
    const fetchFabrics = async () => {
        try {
            const response = await fetch(API,{
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            const data = await response.json();
            setFabrics(data);
            console.log("Fabrics fetched:",data)
        } catch (error) {
            console.error("Error fetching fabrics:", error);
        }
    }

    
    const addFabrics = async (info) => {
        try {
            const response = await fetch(API,{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body: JSON.stringify(info)
            });
            const data = await response.json();
            console.log("Fabrics Added:", data);
          } catch (error) {
            console.error("Error adding fabrics:", error);
          }
          fetchFabrics()
    }

    const editFabrics = async (id, info) => {
      try {
        const response = await fetch(`${API}/${id}`,{
          method:"PUT",
          headers:{
            "Content-Type":"application/json"
          },
          body: JSON.stringify(info)
        });
        const data = await response.json();
        console.log("Fabrics Updated:", data);
        fetchFabrics();
      } catch (error) {
        console.error("Error updating fabrics:", error);
      }
    }

    const deleteFabrics = async (id) => {
      try {
        const response = await fetch(`${API}/${id}`,{
          method:"DELETE",
          headers:{
            "Content-Type":"application/json"
          }
        });
        const data = await response.json();
        console.log("Price Fabrics:", data);
        fetchFabrics();
      } catch (error) {
        console.error("Error deleting fabrics:", error);
      }

    }

  return (
    <FabricContext.Provider value={{ fabrics, fetchFabrics, addFabrics, deleteFabrics, editFabrics }}>
      {props.children}
    </FabricContext.Provider>
  );
};

export default FabricState;
