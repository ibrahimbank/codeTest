import React from "react"
import DropdownFilter from "./DropdownFilter"
import StatusFilter from "./StatusFilter"
import SortByDate from "./SortByDate"

interface Props{
    searchValue: string;
    setSearchValue: React.Dispatch<React.SetStateAction<string>>
}

const Filters = ({searchValue, setSearchValue}: Props) =>{
   
    return <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "10px"
    }}>
<DropdownFilter handleChange={(e)=>{
    setSearchValue(e.target.value)
}} selected={searchValue}/>
<StatusFilter/>
<SortByDate/>
    </div>
}

export default Filters