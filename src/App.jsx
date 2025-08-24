
import Home from './Home/Home';
import AboutUs from './components/AboutUS'
import { Route, Routes } from 'react-router-dom';
import Contact from './components/Contact'
import Resource from './components/Resource'
import Trigg from './components/Trigg'


const App = () => {

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/AboutUs" element={<AboutUs />}></Route>
        <Route path="/Contact" element={<Contact />}></Route>
        <Route path="/Resource" element={<Resource />}></Route>
        <Route path="/trigger" element={<Trigg />}></Route>
      </Routes>
    </>
  );
}

export default App
