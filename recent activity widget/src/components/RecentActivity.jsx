import React from "react";
import "./RecentActivity.css";
import { activities } from "../data/activityData";


function RecentActivity() {


  return (

    <div className="activity-box">


      <h2>Recent Activity</h2>


      <div className="activity-list">


        {activities.map((item) => (

          <div className="activity-card" key={item.id}>


            <div className="activity-icon">

              {item.icon}

            </div>



            <div className="activity-info">


              <h3>
                {item.title}
              </h3>


              <p>
                {item.type} • {item.date}
              </p>


              <span>
                {item.status}
              </span>


            </div>


          </div>


        ))}


      </div>


    </div>

  );

}


export default RecentActivity;