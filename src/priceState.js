import react, { useState } from "react";
import PriceContext from "./priceContext"; 


const PriceState = (props) => {
  
    const API = "http://localhost:5000/prices";

    const API_2 = "http://localhost:5000/orders";

    const [prices,setPrices] = useState([0])
    
    const fetchPrices = async () => {
        try {
            const response = await fetch(API,{
                method:"GET",
                headers:{
                    "Content-Type":"application/json"
                }
            });
            const data = await response.json();
            setPrices(data);
            console.log("Prices fetched:", data);
        } catch (error) {
            console.error("Error fetching prices:", error);
        }
    }

    
    const addPrices = async (info) => {
        try {
            const response = await fetch(API,{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body: JSON.stringify(info)
            });
            const data = await response.json();
            console.log("Prices Added:", data);
          } catch (error) {
            console.error("Error adding prices:", error);
          }
          fetchPrices()
    }

    const updatePrices = async (id, info) => {
      try {
        const response = await fetch(`${API}/${id}`,{
          method:"PUT",
          headers:{
            "Content-Type":"application/json"
          },
          body: JSON.stringify(info)
        });
        const data = await response.json();
        console.log("Prices Updated:", data);
        fetchPrices();
      } catch (error) {
        console.error("Error updating prices:", error);
      }
    }

    const deletePrices = async (id) => {
      try {
        const response = await fetch(`${API}/${id}`,{
          method:"DELETE",
          headers:{
            "Content-Type":"application/json"
          }
        });
        const data = await response.json();
        console.log("Price Deleted:", data);
        fetchPrices();
      } catch (error) {
        console.error("Error deleting prices:", error);
      }

    }

    // Orders related functions can be added here similarly

    const [orders,setOrders] = useState([])

    const fetchOrders = async () => {
      try {
        const response = await fetch(API_2,{
            method:"GET",
            headers:{
                "Content-Type":"application/json"
            }
        });
        const data = await response.json();
        setOrders(data); 
        console.log("Orders fetched:", data);
      } catch (error) {
        console.error("Error fetching orders:", error);
      }

    }

    
    const addOrders = async (info) => {
        try {
            const response = await fetch(API_2,{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body: JSON.stringify(info)
            });
            const data = await response.json();
            console.log("Order Added:", data);
          } catch (error) {
            console.error("Error adding orders:", error);
          }
          fetchOrders()
    }

    
    const updateOrder = async (id, info) => {
      try {
        const response = await fetch(`${API_2}/${id}`,{
          method:"PUT",
          headers:{
            "Content-Type":"application/json"
          },
          body: JSON.stringify(info)
        });
        const data = await response.json();
        console.log("Order Updated:", data);
        fetchOrders();
      } catch (error) {
        console.error("Error updating order:", error);
      }
    }


  return (
    <PriceContext.Provider value={{fetchPrices, prices, addPrices, deletePrices, updatePrices, fetchOrders, orders, addOrders, updateOrder}}>
      {props.children}
    </PriceContext.Provider>
  );
};

export default PriceState;  