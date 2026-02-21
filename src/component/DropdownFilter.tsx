import React from "react"

interface Props {
    handleChange: (e) => void;
    selected: string;
}

const DropdownFilter = ({selected, handleChange}: Props) =>{
    return <div>
        <select
        value={selected}
        onChange={handleChange}
        style={{
            width: "200px",
            height: "50px",
            padding: "0px 1rem"
        }}
        >
            <option>
            All
 
            </option>
            <option>
        
  Credit
            </option>
            <option>
            
  Debit
            </option>
        </select>
    </div>
}

export default DropdownFilter