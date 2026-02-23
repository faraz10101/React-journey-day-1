import React from 'react';
import logo from './logo.svg';
import './App.css';


// function App() {
//   return(
//     <div>
//       <h1>Hello World</h1>
//     </div>
//   );
// }


class App extends React.Component{
  render() {
    let firstName = "Faraz";
    let lastName  = "Ahmed"
    let arr = [1,2,3,4,5,6]
    return(
      <div>
        <h1>{`${firstName} ${lastName}`}</h1>
        <h1>{arr}</h1>
      </div>
    )
  }
}

export default App;
