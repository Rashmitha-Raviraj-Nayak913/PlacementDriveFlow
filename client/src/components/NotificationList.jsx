
function NotificationList({ notifications = [] }) {

    return (
        <div className="notification-list">

            <h3>Recent Notifications</h3>

            {notifications.length === 0 ? (
                <p className="no-notifications">
                    No new notifications.
                </p>
            ) : (
                notifications.map((notification, index) => (
                    <div className="notification-item" key={notification._id || index}>

                        <div className="notification-icon">
                            🔔
                        </div>

                        <div className="notification-content">
                            <h4>{notification.title}</h4>
                            <p>{notification.message}</p>
                            <small>
                                {notification.date || "Recently"}
                            </small>
                        </div>

                    </div>
                ))
            )}

        </div>
    );
}

export default NotificationList;
