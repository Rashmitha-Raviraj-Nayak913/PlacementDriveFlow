
import StatusBadge from "./StatusBadge";

function DriveCard({ drive, onViewDetails }) {
    return (
        <div className="drive-card">

            <div className="drive-card-header">
                <h3>{drive.company}</h3>
                <StatusBadge status={drive.status} />
            </div>

            <p className="drive-role">
                {drive.role}
            </p>

            <button
                className="view-details-btn"
                onClick={() => onViewDetails && onViewDetails(drive)}
            >
                View Details
            </button>

        </div>
    );
}

export default DriveCard;
