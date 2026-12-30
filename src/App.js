import Header from "./Components/Header/Header";
import "./App.css"
import Footer from "./Components/Footer/Footer";
import Content from "./Components/Content/Content";
import { Routes, Route } from "react-router-dom";
import Page2 from "./Components/Page2/Page2";
import Register from "./Components/Register/Register";
import Login from "./Components/Login/Login";
import About from "./Components/About/About";
import AddCard from "./Components/AddCard/AddCard";
import DoctorList from "./Components/DoctorCardList/DoctorList";
import AddCategory from "./Components/AddCategory/AddCategory";
import Categories from "./Components/Categories/Categories";
function App() {
  return (
    <>
    <Header/>

    <Routes>
      <Route path="/" element={<Content/>}/>
      <Route path="/page2" element={<Page2/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/addcard" element={<AddCard/>}/>
      <Route path="/doctors" element={<DoctorList/>}/>
      <Route path="/addcategory" element={<AddCategory/>}/>
      <Route path="/categories" element={<Categories/>}/>
    </Routes>

    <Footer/>
    </>
  );
}

export default App;
