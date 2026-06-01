
import './App.css';
import Firstcomponent from './components/Firstcomponent';
import Secondcomponent from './components/Secondcomponent';
import Contactus from './components/Contactus';
import Help from './components/Help';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome To Learning React</h1> 
        <h2>React is fun</h2>   
      </header>

         {/*Below we render/display our componets  */}
         <Firstcomponent/>
         <Secondcomponent/>
         <Contactus/>
         <Help/>
    </div>
  );
}

export default App;

// JSX code - Javascript, HTML and CSS file.
// Create other two components... Contact us and help components and style them with your own content.Render them on App.js component.
