import { useState } from "react"
import "./style/table.css"

function Table({ columnData }) {

  const tableData = [
    { className: "FY BCom", dept: "Commerce", year: "1st Year", strength: 120, status: "Active" },
    { className: "SY BCom", dept: "Commerce", year: "2nd Year", strength: 110, status: "Active" },
    { className: "TY BSc", dept: "Science", year: "3rd Year", strength: 90, status: "Inactive" },
    { className: "FY BSc", dept: "Science", year: "1st Year", strength: 80, status: "Active" },
    { className: "TY BA", dept: "Arts", year: "3rd Year", strength: 75, status: "Inactive" },
    { className: "FY BA", dept: "Arts", year: "1st Year", strength: 95, status: "Active" },
  ]

  const [currentPage, setCurrentPage] = useState(1)
  const rowsPerPage = 3

  const totalPages = Math.ceil(tableData.length / rowsPerPage)

  const indexOfLast = currentPage * rowsPerPage
  const indexOfFirst = indexOfLast - rowsPerPage
  const currentRows = tableData.slice(indexOfFirst, indexOfLast)

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page)
    }
  }

  return (
    <div className="faculty-table-card">
      <div className="table-wrapper">
        <table className="mod-table">
          <thead>
            <tr>
              {columnData?.map((col, index) => (
                <th key={index}>{col}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            {currentRows.map((row, index) => (
              <tr key={index}>
                <td>{row.className}</td>
                <td>{row.dept}</td>
                <td>{row.year}</td>
                <td>{row.strength}</td>
                <td>
                  <span className={`badge ${row.status === "Active" ? "active" : "inactive"}`}>
                    {row.status}
                  </span>
                </td>
                <td>
                  <button className="action-btn">Edit</button>
                  <button className="action-btn danger">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="pagination">
        <button
          className="page-btn"
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Prev
        </button>

        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            className={`page-btn ${currentPage === i + 1 ? "active" : ""}`}
            onClick={() => goToPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}

        <button
          className="page-btn"
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default Table