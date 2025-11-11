import {useState} from "react";
import { useGoogleLogin } from "@react-oauth/google";
import { googleAuth } from "./api";
import {useNavigate} from 'react-router-dom';
    
const GoolgeLogin = (props) => {
	const [user, setUser] = useState(null);
	const navigate = useNavigate();
	const responseGoogle = async (authResult) => {
		try {
			console.log("The authres: ", authResult);
			if (authResult["code"]) {
				const result = await googleAuth(authResult.code);
				const {email, name, image} = result.data.user;
				const token = result.data.token;
				const obj = {email,name, token, image};
				localStorage.setItem('user-info',JSON.stringify(obj));
				navigate('/dashboard');
			} else {
				console.log(authResult);
				throw new Error(authResult);
			}
		} catch (e) {
			console.log('Error while Google Login...', e);
		}
	};

	const googleLogin = useGoogleLogin({
		onSuccess: responseGoogle,
		onError: responseGoogle,
		flow: "auth-code",
	});

	return (
		<div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
			<div className="max-w-md w-full bg-white shadow-md rounded-lg p-8 text-center">
				<h1 className="text-2xl font-semibold text-gray-800 mb-2">Welcome</h1>
				<p className="text-sm text-gray-500 mb-6">Sign in with your Google account to continue to the dashboard.</p>

				<button
					onClick={googleLogin}
					className="w-full inline-flex items-center justify-center gap-3 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500"
				>
					<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 48 48">
						<path fill="#fbbc05" d="M43.6 20.5H42V20H24v8h11.3C34.7 32 30 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.2l5.7-5.6C33.9 6.1 29.2 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20c11.1 0 20-8.9 20-20 0-1.3-.1-2.6-.4-3.8z"/>
						<path fill="#518ef8" d="M6.3 14.7l6.6 4.8C14.2 16 18.8 13.6 24 13.6c3.1 0 5.8 1.2 7.9 3.2l5.7-5.6C33.9 6.1 29.2 4 24 4 16.6 4 10.1 8.1 6.3 14.7z"/>
						<path fill="#28b446" d="M24 44c5.9 0 10.9-2.1 14.9-5.7l-7-5.6c-2.2 1.6-5 2.6-7.9 2.6-6 0-10.7-4-12.4-9.4l-6.7 5.2C9.9 38.9 16.4 44 24 44z"/>
						<path fill="#f14336" d="M43.6 20.5H42V20H24v8h11.3c-1.2 3.6-3.9 6.5-7.3 8.1 0 .1 0 .1 0 .2l7 5.6C39.8 40.6 48 32.2 48 24c0-1.3-.1-2.6-.4-3.8z"/>
					</svg>
					<span className="font-medium">Sign in with Google</span>
				</button>
			</div>
		</div>
	);
};

export default GoolgeLogin;