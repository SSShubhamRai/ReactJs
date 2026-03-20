import React from "react";
import Card from "./Components/Card";

const App = () => {
  return (
    <div className="parent">
      <Card user='Babli Jha' age='22' image='https://images.unsplash.com/photo-1773534847233-4fe884f29ad7?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'/>
      <Card user='Shubham Kumar Rai' age='24' image='https://images.unsplash.com/photo-1773687887297-74f30b3c7344?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'/>
      <Card user='Palak Priyadarshni' age='25' image='https://images.unsplash.com/photo-1654765827358-97fd19c8baf3?q=80&w=988&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'/>
    </div>
  );
};

export default App;
