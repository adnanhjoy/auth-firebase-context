import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/UserContext';



const Header = () => {
    const { user, logOut } = useContext(AuthContext)

    const userLogOut = () => {
        logOut()
        .then( () => {})
        .catch( error => console.error(error))
    }

    return (
        <div>
            <div className="navbar bg-blue-700">
                <div className="navbar-start">
                    <a className="btn btn-ghost normal-case text-xl">daisyUI</a>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1 text-white items-center">
                        <li><Link to='/'>Home</Link></li>
                        
                        <li><Link to='/register'>Register</Link></li>
                        <p>{user?.email}</p>
                    </ul>
                </div>
                <div className="navbar-end">
                    {user?<button onClick={userLogOut} className="btn btn-sm">Sign Out</button> : <button className="btn btn-sm"><Link to='/login'>Login</Link></button>}
                </div>
            </div>
        </div>
    );
};

export default Header;