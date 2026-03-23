import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import './App.css';
import { lazy } from 'react';
// import BMW from './components/BMW';
// import Audi from './components/Audi';
// import Jguar from './components/Jguar';
// import Lexus from './components/Lexus';
// import Welcome from './components/Welcome';
// import Page1 from './components/Page1';
// import Page2 from './components/Page2';


const BMW = lazy(() => import('./components/BMW'));
const Audi = lazy(() => import('./components/Audi'));
const Jguar = lazy(() => import('./components/Jguar'));
const Lexus = lazy(() => import('./components/Lexus'));
const Welcome = lazy(() => import('./components/Welcome'));
const Page1 = lazy(() => import('./components/Page1'));
const Page2 = lazy(() => import('./components/Page2'));




function App() {
  return (

    <BrowserRouter>

    <div className="App">

      <Routes>
        <Route path='/bmw' element={<BMW/>}/>
        <Route path='/audi' element={<Audi/>}/>
        <Route path='/lexus' element={<Lexus/>}/>
        <Route path='/jaguar' element={<Jguar/>}/>
        <Route path='/welcome' element={<Welcome/>}/>
        <Route path='/welcome/page1' element={<Page1/>}/>
        <Route path='/welcome/page2' element={<Page2/>}/>
      </Routes>

      <ul style={{listStyle: 'none'}}>
        <li><Link to='/bmw'>page BMW</Link></li> 
        <li><Link to='/audi'>page Audi</Link></li> 
        <li><Link to='/lexus'>page Lexus</Link></li> 
        <li><Link to='/jaguar'>page jaguar</Link></li> 
        <li><Link to='/welcome'>Welcome</Link></li> 

      </ul>


    </div>

    </BrowserRouter>

  );
}

export default App;
