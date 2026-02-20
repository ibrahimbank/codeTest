import React from "react"

interface Props {
    handleChange: () => void;
    selected: string;
}

const DropdownFilter = ({selected, handleChange}: Props) =>{
    return <div>
        <select
        value={selected}
        onChange={handleChange}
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