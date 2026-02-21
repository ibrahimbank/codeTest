import React from "react"
import { TableData } from "../types/generalTypes"

interface Props {
    data: TableData[]
}

const Table = ({ data }: Props) => {
    return <table>
        <thead>
            <th>
                id
            </th>
            <th>
                Amount
            </th>
            <th>
                Type
            </th>
            <th>
                Status
            </th>
            <th>
                Date
            </th>
        </thead>
        <tbody>
            {
                data.map((da) => {
                    return <tr>
                        <td align="center">
                            {da?.id}
                        </td>
                        <td align="center">
                        ₦{da?.amount.toLocaleString()}
                        </td>
                        <td align="center" style={{textTransform: "capitalize"}}>
                            {da?.type}
                        </td>
                        <td align="center" style={{textTransform: "capitalize"}}>
                            {da?.status}
                        </td>
                        <td align="center">
                            {da?.date}
                        </td>

                    </tr>
                })
            }

        </tbody>
    </table>
}

export default Table