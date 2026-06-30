import CandidateCard from "./components/CandidateCard";
import { candidate } from "./data/candidateData";
import "./App.css";


function App() {


  return (

    <div className="app">

      <h1>
        Candidate Profile
      </h1>


      <CandidateCard candidate={candidate}/>


    </div>

  );

}


export default App;