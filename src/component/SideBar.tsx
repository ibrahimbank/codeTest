import React from "react"

const Sidebar = () =>{
    return <div style={{
        borderRight: "2px solid #000",
        display:"flex",
        flexDirection: "column",
        alignItems: "center",
        gap:"20px",
        height: "100%",
        padding: "2rem 0rem",
        overflowX: "hidden"

    }}>

<p style={{
    background:  "green",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "1rem",
    color: "#fff",
    cursor: "pointer"
}}>Dashboard</p>
    </div>
}

export default Sidebar