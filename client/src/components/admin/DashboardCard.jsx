import React from 'react'
import "../admin/style/dashboardCard.css"
import { LuUsers } from "react-icons/lu";

function DashboardCard({ icon ,bg ,title="--",value="--"}) {
    return (
        <div className="dashboard-card">
            <div className="card-top">
                <div className="card-icon"  style={{backgroundColor:bg ,color:"#fff"}}>
                    {icon}
                </div>
                <span className="card-change positive">+4%</span>
            </div>

            <div className="card-bottom">
                <h3>{title}</h3>
                <p className="card-value">{value}</p>
            </div>
        </div>


    )
}

export default DashboardCard