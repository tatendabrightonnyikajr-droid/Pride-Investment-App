import{Navigate} from 'react-router-dom';
function PrivateRoute({children}){
    const token = localStorage.getItem('token'); // or howerver you store auth
    // if no token, redirect to login
    if(!token){
        return<Navigate to="/login" replace />;

    }
    // if token exists, render the protected component
    return children;
}
export default PrivateRoute;