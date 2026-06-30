import { useState } from "react";

function App(){
  const [tasks, setTasks] = useState([
    "Learn React",
    "Learn JavaScript",
    "Learn Css"
  ])
 
  function addTask(){
    setTasks([
      ...tasks,
      "New Task"
    ])
  }

  return(
    <div>
      <h1>Student Task Manager</h1>
      {
        tasks.map((task, index)=>(
          <h2 key={index}>{task}</h2>
        ))
      }
      <button onClick={addTask}>Add Task</button>
    </div>
  );
}

/*
function App(){
  const [count, setCount] = useState(0)
  function increaseCount(){
    setCount(count + 1);
  }
  function decreaseCount(){
    setCount(count - 1);
  }

  return(
    <div>
      <h1>Counter:{count}</h1>
      <button onClick={increaseCount}>Increase</button><br></br>
      <button onClick={decreaseCount}>Decrease</button>
    </div>
  );

}
*/

// example 1 (props)
/*
function Task(props){
  return (
    <div>
      <h2>{props.title}</h2>
      <p>{props.duration}</p>
      <p>{props.completed}</p>
    </div>)

};


function App(){
  const studentname = "Martin";
  const course = "ICT";
  const dreamcarrier = "Business Analyst";

  return(
    <div>
      <h1>Hellow Bro!</h1>
      <p>I am learning React.</p>
      <p>Student Name: {studentname}</p>
      <p>Course: {course}</p>
      <p>Dream Career: {dreamcarrier}</p>
      <Task 
        title = "Study React"
        duration = "2 hour"
        completed = "No"
      />
      <Task title = "Study JavaScript"/>
      <Task title = "Study CSS"/>
    </div>
  )
}
*/

//example 2 (counter) useStates
/*
function App(){
  const [count, setCount] = useState(0);

  function increaseCount(){
    setCount(count + 1);
  }

  return(
    <div>
      <h1>{count}</h1>
      <button onClick={increaseCount}>Increase</button>
    </div>
  );
}
*/


export default App;