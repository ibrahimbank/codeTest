import React from "react"
import DropdownFilter from "./DropdownFilter"
import StatusFilter from "./StatusFilter"
import SortByDate from "./SortByDate"

const Filters = () =>{
    return <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "10px"
    }}>
<DropdownFilter handleChange={()=>{
    
}} selected={")"}/>
<StatusFilter/>
<SortByDate/>
    </div>
}

export default Filters