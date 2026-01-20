import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

  
  const fetchEmployees = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first!");
      navigate("/");
      return;
    }

    try {
      const response = await axios.get("http://localhost:4000/employees", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setEmployees(response.data);
    } catch (error) {
      console.log("Error fetching employees:", error);
      alert("⚠️ Session expired or unauthorized access!");
      localStorage.removeItem("token");
      navigate("/");
    }
  };

  // Delete employee with token
  const deleteEmployee = async (id) => {
    const token = localStorage.getItem("token");

    try {
      await axios.delete(`http://localhost:4000/employee/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      alert("✅ Employee deleted successfully!");
      fetchEmployees();
    } catch (error) {
      console.log("Error deleting employee:", error);
      alert("⚠️ Unauthorized or token expired!");
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Logout user
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="container mx-auto mt-8 px-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">
          Registered Employees
        </h2>
        <button
          onClick={handleLogout}
          className="bg-blue-400 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Logout
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 rounded-lg">
          <thead className="bg-gray-800 text-white">
            <tr>
              <th className="py-2 px-4 text-left">ID</th>
              <th className="py-2 px-4 text-left">Name</th>
              <th className="py-2 px-4 text-left">Email</th>
              <th className="py-2 px-4 text-left">Designation</th>
              <th className="py-2 px-4 text-left">Salary</th>
              <th className="py-2 px-4 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {employees.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center py-4 text-gray-600">
                  No employees found
                </td>
              </tr>
            ) : (
              employees.map((employee) => (
                <tr
                  key={employee.id}
                  className="border-b border-gray-200 hover:bg-gray-100"
                >
                  <td className="py-2 px-4">{employee.id}</td>
                  <td className="py-2 px-4">{employee.name}</td>
                  <td className="py-2 px-4">{employee.email}</td>
                  <td className="py-2 px-4">{employee.designation}</td>
                  <td className="py-2 px-4">{employee.salary}</td>
                  <td className="py-2 px-4">
                    <Link
                      to={`/edit/${employee.id}`}
                      className="bg-yellow-400 text-white px-3 py-1 rounded-lg text-sm mr-2 hover:bg-yellow-500 transition"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => deleteEmployee(employee.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-600 transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default EmployeeList;
