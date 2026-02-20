import React from "react"

interface Props {
    title: string;
    value: number;
}

const SummaryCard = ({title, value}: Props) =>{
    return <div>
    <h4>{title}</h4>
    <h2>{value}</h2>
    </div>
}

export default SummaryCard