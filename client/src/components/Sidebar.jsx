
function Sidebar({ activePage, setActivePage }) {

    const menuItems = [
        "Dashboard",
        "Placement Drives",
        "My Applications",
        "Notifications",
        "Profile"
    ];

    return (
        <aside className="sidebar">

            <div className="sidebar-logo">
                <h2>DriveFlow</h2>
            </div>

            <nav className="sidebar-menu">
                {menuItems.map((item) => (
                    <button
                        key={item}
                        className={`sidebar-link ${
                            activePage === item ? "active" : ""
                        }`}
                        onClick={() => setActivePage(item)}
                    >
                        {item}
                    </button>
                ))}
            </nav>

            <div className="sidebar-footer">
                <p>Placement Management System</p>
            </div>

        </aside>
    );
}

export default Sidebar;
