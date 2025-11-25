import { useState } from "react";
import CustomerContext from "./customerContext";

const CustomerProvider = (props) => {
  

  const API = "http://localhost:5000/customers";
  const API_2 = "http://localhost:5000/measurements";
  
  const [customers,setCustomers] = useState([])
  
  const fetchCustomers = async () => {
    try {
        const response = await fetch(API,{
            method:"GET",
            headers:{
                "Content-Type":"application/json"
            }

        });
        const data = await response.json();
        setCustomers(data);
    } catch (error) {
        console.error("Error fetching customers:", error);
    }
  }

  const addCustomers = async (customerData) => {
    try {
        const response = await fetch(API,{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body: JSON.stringify(customerData)

        });
        const data = await response.json();
        console.log("Customer Added Successfully",data);
    } catch (error) {
        console.error("Error adding customer:", error);
    }
  }

  const updateCustomer = async (id, customerData) => {
    try {
        const response = await fetch(`${API}/${id}`,{
            method:"PUT",
            headers:{
                "Content-Type":"application/json"
            },
            body: JSON.stringify(customerData)
        });
        const data = await response.json();
        console.log("Customer Updated Successfully",data);
    } catch (error) {
        console.error("Error updating customer:", error);
    }
    fetchCustomers();
    fetchMeasurement();
  }

  const deleteCustomer = async (id) => {
    try {
        const response = await fetch(`${API}/${id}`,{
            method:"DELETE",
            headers:{
                "Content-Type":"application/json"
            }
        });
        const data = await response.json();
        console.log("Customer Deleted Successfully",data);
    } catch (error) {
        console.error("Error deleting customer:", error);
    }
  }

  const [ measurement, setMeasurement ] = useState([])

  const fetchMeasurement = async () => {
    try {
        const response = await fetch(`${API_2}`,{
            method:"GET",
            headers:{
                "Content-Type":"application/json"
            }

        });
        const data = await response.json();
        setMeasurement(data);
    } catch (error) {
        console.error("Error fetching measurements:", error);
    }
  }

  const addMeasurement = async (measurementData) => {
    try {
        const response = await fetch((API_2),{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body: JSON.stringify(measurementData)
        });
        const data = await response.json();
        console.log("Customer Measurements Added Successfully",data);
        fetchCustomers();
    } catch (error) {
        console.error("Error fetching measurements:", error);
    }
  }

  const deleteMeasurement = async (id) => {
    try {
        const response = await fetch(`${API_2}/${id}`,{
            method:"DELETE",
            headers:{
                "Content-Type":"application/json"
            }
        });
        const data = await response.json();
        console.log("Measurement Deleted Successfully",data);
    } catch (error) {
        console.error("Error deleting measurement:", error);
    }
    fetchCustomers();
    fetchMeasurement();
  }

  return (
    <CustomerContext.Provider value={{ fetchCustomers , customers , fetchMeasurement , measurement , addCustomers , addMeasurement , updateCustomer , deleteCustomer , deleteMeasurement}}>
      {props.children}
    </CustomerContext.Provider>
  );
};

export default CustomerProvider;