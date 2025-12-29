import { useState } from "react";
import AddTask from "./components/AddTask";
import Header from "./components/Header";
import List from "./components/List";
import data from "./components/Data";
function App() {
  const [tasks, setTasks] = useState(data);
  const [priorityList, setPriority] = useState([{ id: 1, Value: "High" }, { id: 2, Value: "Medium" }, { id: 3, Value: "Low" }]);
  const [defaultStatus, setStatus] = useState("Total");
  return <>
    <Header />
    <AddTask task={[tasks, setTasks]} defaults={[defaultStatus, setStatus]} priorityList={priorityList} />
    <List task={[tasks, setTasks]} priority={[priorityList, setPriority]} defaults={defaultStatus} />
  </>
}

export default App;