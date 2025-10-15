import React from 'react';
import { Redirect } from 'react-router-dom';
import { useAdminAuth } from '../context/AdminAuthContext';

const ProtectedRoute = ({ children }) => {
    const { admin, loading } = useAdminAuth();

    if (loading) {
        return (
            <div className="d-flex align-items-center justify-content-center bg-light" style={{ minHeight: "100vh" }}>
                <div className="text-center">
                    <div className="spinner-border text-warning mb-3" style={{ width: "3rem", height: "3rem", borderBottomColor: "#CB3B0F" }}></div>
                    <p className="text-muted">Loading...</p>
                </div>
            </div>
        );
    }
    if (!admin) {
        return <Redirect to='/admin/login' replace />;
    }
    return children;
};

export default ProtectedRoute;