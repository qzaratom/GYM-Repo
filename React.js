//first step
//Install Node.js
//check information (node -v),(npm -v)
//Then we create the project (npm create vite@latest student-task-manager)
//Install create-vite@...(y)
//frame work (React)
//variant (JavaScript)
//Eslint

//src - where we write react code
//App.jsx - main page
//main.jsx - starts the application
//public - images and files
//package.json - project information

//jsx (HTML in React) JSX = (HTML and Javascript)
//example

//----------------------------------------using variables for dynamic data we use-----------------------------------------
//instead of this
<h1>Martin</h1>

// we can do this 
function App(){
    const name = "Martin";
    return (
        <div>
            <h1>Hello Bro {name}</h1>
        </div>
    )
}

// the {} this tells React that, that is a javascript variable to be handled as javascript man.

//--------------------------------React Components----------------------------------------------------------
//piece UI code (create componet once and reuse it) Avoinding repeating it several times in different pages 
//example
//componet one
function Task() {
  return <h2>Study React</h2>;
}
//componet 2
// when react sees this (<Task/>), it knows that we are calling component one.
function App() {
  return (
    <div>
      <Task />
    </div>
  );
}

export default App;
// so this will always give us the output Study Reat....
// but if we want to change or add something in that component....????

//----------------------------Props----------------------------------------------------------
//props tell components which data to display. Basically data that we send to the components
 // when react sees this, it knows that we are calling component one.
 //example one
 //Task(props) means that when one is using this component i will carry everything they pass in it.
 // and put that information in the object called props.
 //This is a read only kind of data
 function Task(props){
    return <h2>{props.title}</h2>;
 }
// then inser data in it
function App(){
    return (
        <div>
            <Task title = "study react"/>
            <Task title = "study javascript"/>
            <Task title = "study css"/>
        </div>
    );
}
//this is how the object will appear
props = {
  title: "Study React"
}

// for multiple props
function  Task(props){
    return(
        <div>
            <h1>{props.title}</h1>
            <p>{props.duration}</p>
            <p>{props.completed}</p>
        </div>
    )
}
// calling it
function App(){
    return(
        <div>
            <Task title ="study react"/>
            <Task duration ="3 hours"/>
            <Task completed = "Yes"/>
            <Task title = "study javascript"/>
        </div>
    )
}

//-----------------------State (useState)--------------------------------
let count = 0; // displays 0
//so react does not see that 
// we use states--- this is the special data that react can watch or read
// it just realize changes and updates what the user sees or the screen 
// this is what we call re-rendering (React runs the component again to update what you see.)

// before we do anything we first import the library
import { useState } from "react";

// how we do it man
let count = 0; //normally javascript

// in react 
const [count, setCount] = useState(0);
// state 0 means that it start from 0 the counter 

