import React from "react";
import NotificationCard from "./components/NotificationCard";
import { notifications } from "./data/notifications";
import "./App.css";


function App() {


  return (

    <div className="container">


      <h1>
        Candidate Notifications
      </h1>


      <p className="subtitle">
        Stay updated with your latest activities
      </p>



      <div className="notification-list">


        {
          notifications.map((item) => (

            <NotificationCard

              key={item.id}

              data={item}

            />

          ))
        }


      </div>


    </div>

  );


}


export default App;