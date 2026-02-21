import React from "react"

interface Props {
    title: string;
    value: number;
}

const SummaryCard = ({title, value}: Props) =>{
    return <div style={{
        border: "1px solid gray",
        borderRadius: "4px",
        padding: "2rem", 
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        width: "100%"
    }}>
    <h4>{title}</h4>
    <h2>₦{value.toLocaleString()}</h2>
    </div>
}

export default SummaryCard