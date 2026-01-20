import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function EditEmployee() {
  
// use usestae hook for storing employee details
  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    designation: "",
    salary: "",
  });

 // it wil get employee id from url
  const { id } = useParams();

  //after udating

  const navigate = useNavigate();


  useEffect(() => {
    axios
      .get("http://localhost:4000/employees") // Get all employees from backend
      .then((response) => {
        // Find the employee with the matching id
        const foundEmployee = response.data.find(
          (emp) => emp.id === parseInt(id)
        );
        // Set the employee data to state
        if (foundEmployee) {
          setEmployee(foundEmployee);
        }
      })
      .catch((error) => {
        console.log("Error fetching employee:", error);
      });
  }, [id]); // Run this effect whenever the id changes

  // 
  const handleChange = (event) => {
    // Update the state for the changed field
    setEmployee({
      ...employee,
      [event.target.name]: event.target.value,
    });
  };

 
  const handleSubmit = async (event) => {
    event.preventDefault(); // Prevent page reload
    try {
      // Send updated data to backend
      await axios.put(`http://localhost:4000/employee/${id}`, employee);
      alert("✅ Employee updated successfully!");
      // Redirect to employee list page
      navigate("/employees");
    } catch (error) {
      console.log("Error updating employee:", error);
    }
  };

  // tailwind ui
  return (
    <div className="max-w-md mx-auto bg-green-100 shadow-lg rounded-2xl p-6 mt-10">
      <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
        Edit Employee
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name */}
        <input
          className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
          name="name"
          value={employee.name}
          onChange={handleChange}
          placeholder="Enter name"
        />

        {/* Email */}
        <input
          className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
          name="email"
          value={employee.email}
          onChange={handleChange}
          placeholder="Enter email"
        />

        {/* Designation */}
        <input
          className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
          name="designation"
          value={employee.designation}
          onChange={handleChange}
          placeholder="Enter designation"
        />

        {/* Salary */}
        <input
          className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
          name="salary"
          value={employee.salary}
          onChange={handleChange}
          placeholder="Enter salary"
        />

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-green-400 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition duration-300"
        >
          Update
        </button>
      </form>
    </div>
  );
}

export default EditEmployee;
