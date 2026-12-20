import "./style/delete.css"
import { MdDelete } from "react-icons/md"

function Delete({ onDelete, onClose, loading , h3Text, pText,text}) {

  return (

    <div className="del-overlay">

      <div className="del-modal">

        <div className="del-header">

          <div className="del-icon">
            <MdDelete size={20}/>
          </div>

          <div className="del-title">
            <h3>{h3Text||"Delete item"}</h3>
            <p>{pText||"This action cannot be undone."}</p>
          </div>

        </div>


        <div className="del-body">
          {text||"Deleting this item will permanently remove it from the system."}
        </div>


        <div className="del-actions">

          <button
            className="btn-cancel"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            className="btn-delete"
            onClick={onDelete}
            disabled={loading}
          >
            {loading ? "Deleting..." : "Delete"}
          </button>

        </div>

      </div>

    </div>

  )
}

export default Delete