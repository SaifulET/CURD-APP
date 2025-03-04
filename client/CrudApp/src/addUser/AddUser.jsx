import { useState } from "react";
import "./addUser.css"
import axios from "axios"
import toast from "react-hot-toast";
import { Link ,useNavigate} from 'react-router-dom';
const AddUser = () => {
const navigate = useNavigate();
  const user={
    name:"",
    email:"",
    address:"",
  };
  const [add,setAdd]=useState(user);
  const InputChange=(e)=>{
    const {name,value}=e.target;
    console.log(name,value);
    setAdd({...add,[name]:value});
  }
const SubmitForm=async(e)=>{
    
    try {
      e.preventDefault();
      const response= await axios.post("http://localhost:3000/api/UserCreate",add);
      toast.success(response.data.message,{position:"top-right"});
      navigate("/")

    } catch (error) {
      console.log(error)
    }
    
    
}
    return (
        <div className="addUser">
          <Link to="/"type="button" className="btn btn-secondary"><i className="fa-solid fa-backward"></i> Back</Link>
          <h3>Add New User</h3>
          <form className="addUserForm" onSubmit={SubmitForm}>
            <div className="InputGroup">
              <label htmlFor="name">Name: </label>
              <input onChange={InputChange} type="text" name="name" id="name"autoComplete="off" placeholder="Enter the Name " />
            </div>
            <div className="InputGroup">
              <label htmlFor="email">Email: </label>
              <input onChange={InputChange} type="email" name="email" id="email"autoComplete="off" placeholder="Enter the email " />
            </div>
            <div className="InputGroup">
              <label htmlFor="address">Address: </label>
              <input onChange={InputChange} type="text" name="address" id="address"autoComplete="off" placeholder="Enter the address " />
            </div>
            <div className="InputGroup">
            <button type="submit" className="btn btn-info">Submit</button>
            </div>
          </form>
          
        </div>
    );
};

export default AddUser;