import React from "react"
import Sidebar from "../component/SideBar"
import SummaryCard from "../component/SummaryCard"
import Table from "../component/Table"
import Filters from "../component/Filters"


const Dashboard  = () => {
    return <div style={{
        display:"flex",
        gap:"20px"
    }}>
   {/* left side */}

   <section style={{
    flex: 1,
        display:"flex",
        flexDirection: "column",
        gap:"20px"
    }}>
   <Sidebar/>
   </section>

      {/* right side */}

      <section style={{
    flex: 4,
        display:"flex",
        flexDirection: "column",
        gap:"20px"
    }}>
  <SummaryCard title={""} value={0}/>
  <Filters/>
  <Table/>
   </section>


    </div>
}

export default Dashboard