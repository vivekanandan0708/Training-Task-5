import React from "react";
import "./NotificationCard.css";


function NotificationCard({ data }) {


  return (

    <div className={`notification-card ${data.status}`}>


      <div className="notification-header">


        <h3>
          {data.title}
        </h3>


        <span className="status">

          {data.status}

        </span>


      </div>



      <p>
        {data.message}
      </p>



      <div className="date">


        <span>
          📅 {data.date}
        </span>


        <span>
          ⏰ {data.time}
        </span>


      </div>


    </div>

  );


}


export default NotificationCard;