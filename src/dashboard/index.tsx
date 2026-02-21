import React, { useState } from "react"
import Sidebar from "../component/SideBar"
import SummaryCard from "../component/SummaryCard"
import Table from "../component/Table"
import Filters from "../component/Filters"
import { Data } from "../util/data"

const TotalCredit = Data.filter(da => da.type === "credit").reduce(
    (accumulator, currentValue) => accumulator + currentValue.amount,
    0,
  );

const TotalDebit = Data.filter(da => da.type === "debit").reduce(
    (accumulator, currentValue) => accumulator + currentValue.amount,
    0,
  );


const SummaryData = [
    {
        name: "Total Credit",
        value: TotalCredit
    },
    {
        name: "Total Debit",
        value: TotalDebit
    },
    {
        name: "Net Balance",
        value: TotalCredit + TotalDebit
    },
]


const Dashboard  = () => {
    const [searchValue, setSearchValue] = useState("")
    return <div style={{
        display:"flex",
        gap:"20px",
        height: "100vh",
        overflowX: "hidden",
        
    }}>
   {/* left side */}

   <section style={{
    flex: 1,
        
    }}>
   <Sidebar/>
   </section>

      {/* right side */}

      <section style={{
    flex: 4,
        display:"flex",
        flexDirection: "column",
        gap:"20px",
        padding: "2rem 2rem"
    }}>
       <div style={{
        display: "flex",
        gap: "2rem",
        width: "100%"
       }}>
       {
            SummaryData?.map((summary)=>{
                return  <SummaryCard title={summary?.name} value={summary?.value}/>
            })
        }
       </div>
 
  <Filters searchValue={searchValue} setSearchValue={setSearchValue}/>
  <Table data={searchValue && searchValue !== "All" ? Data?.filter(da => da.type.toLowerCase() === searchValue.toLowerCase()) : Data}/>
   </section>


    </div>
}

export default Dashboard