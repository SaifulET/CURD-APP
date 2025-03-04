import "./App.css"
import {BrowserRouter, Route, Routes} from "react-router-dom"
import User from "./getUser/User";
import AddUser from "./addUser/AddUser";
import UpdateUser from "./updateUser/UpdateUser";
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<User/>}></Route>
        <Route path="/add" element={<AddUser/>}></Route>
        <Route path={`/update/:id`} element={<UpdateUser/>}></Route>

      </Routes>
    </BrowserRouter> 
  );
};

export default App;