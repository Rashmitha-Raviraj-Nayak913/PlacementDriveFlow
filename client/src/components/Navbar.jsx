
function Navbar({ userName = "Student" }) {

    return (
        <header className="navbar">

            <div className="navbar-title">
                <h2>Placement Portal</h2>
                <p>Welcome back, {userName}!</p>
            </div>

            <div className="navbar-user">
                <div className="user-avatar">
                    {userName.charAt(0).toUpperCase()}
                </div>

                <span>{userName}</span>
            </div>

        </header>
    );
}

export default Navbar;
