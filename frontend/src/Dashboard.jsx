import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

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
    <div className="min-h-screen bg-linear-to-b from-white to-gray-50 flex items-center justify-center p-6">
            <div className="max-w-xl w-full bg-white rounded-xl shadow-lg p-6 flex flex-col items-center gap-4">
                <img
                    src={userInfo?.image}
                    alt={userInfo?.name}
                    className="w-24 h-24 rounded-full object-cover border-2 border-gray-200"
                />
                <h1 className="text-2xl font-semibold text-gray-800">Welcome {userInfo?.name}</h1>
                <h3 className="text-sm text-gray-500">{userInfo?.email}</h3>

                <div className="mt-4 w-full flex justify-center">
                    <button
                        onClick={handleLogout}
                        className="px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-700"
                    >
                        Logout
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Dashboard