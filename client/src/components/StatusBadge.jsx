
function StatusBadge({ status }) {
    const getStatusColor = () => {
        switch (status?.toLowerCase()) {
            case "open":
                return "#16a34a";
            case "closed":
                return "#dc2626";
            case "upcoming":
                return "#2563eb";
            default:
                return "#64748b";
        }
    };

    return (
        <span
            style={{
                backgroundColor: getStatusColor(),
                color: "white",
                padding: "5px 12px",
                borderRadius: "20px",
                fontSize: "12px",
                fontWeight: "600"
            }}
        >
            {status || "Unknown"}
        </span>
    );
}

export default StatusBadge;
