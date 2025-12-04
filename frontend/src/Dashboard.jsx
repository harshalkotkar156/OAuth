import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import Notes from './Notes';

const Dashboard = () => {
    const [userInfo, setUserInfo] = useState(null);
    const navigate = useNavigate();

    useEffect(()=>{
        const data = localStorage.getItem('user-info');
        const userData = JSON.parse(data);
        setUserInfo(userData);
    },[])

    const handleLogout = ()=>{
        localStorage.removeItem('user-info');
        navigate('/login');
    }

    return (
        <div className="min-h-screen bg-linear-to-b from-white to-gray-50">
            {/* User Profile Header */}
            <div className="bg-white shadow-sm border-b border-gray-200">
                <div className="max-w-6xl mx-auto p-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <img
                            src={userInfo?.image}
                            alt={userInfo?.name}
                            className="w-12 h-12 rounded-full object-cover border-2 border-gray-200"
                        />
                        <div>
                            <h1 className="text-lg font-semibold text-gray-800">{userInfo?.name}</h1>
                            <p className="text-sm text-gray-500">{userInfo?.email}</p>
                        </div>
                    </div>
                    
                    <button
                        onClick={handleLogout}
                        className="px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-700"
                    >
                        Logout
                    </button>
                </div>
            </div>

            {/* Notes Section */}
            <Notes />
        </div>
    )
}

export default Dashboard