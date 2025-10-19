// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { FaGoogle, FaEye, FaEyeSlash } from 'react-icons/fa';
// import { ToastContainer, toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import { assets } from '../assets/images/assets';
// import axios from 'axios';


// const Signup = () => {
//   const [username, setUsername] = useState('');
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [passwordStrength, setPasswordStrength] = useState("");
//   const api = import.meta.env.VITE_API_URL


//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const signupData = {
//       username,
//       email,
//       password,

//     };

//     try {
//       const response = await axios.post(`${api}/api/auth/register`,
//         signupData,
//         { withCredentials: true }
//       );
//       // localStorage.setItem('token', response.data.token);
//       // localStorage.setItem('role', response.data.user.role);
//       // alert(`Registration successful! Role: ${response.data.user.role}`);


//       if (response.status === 201) {
//         toast.success("Registration successful!", {
//           position: "top-right",
//           style: {
//             backgroundColor: '#2563eb',
//             color: 'white',
//             padding: '6px 10px',
//             fontSize: '12px',
//             minHeight: '30px',
//           },
//         });

//         setTimeout(() => {
//           navigate('/homepage');
//         }, 1500);
//       }
//     } catch (error) {
//       console.log("Signup Error", error.message);

//       toast.error(error.message, {
//         position: "top-right",
//         style: {
//           backgroundColor: '#e53e3e',
//           color: 'white',
//           padding: '6px 10px',
//           fontSize: '12px',
//           minHeight: '30px',
//         },
//       });
//     }

//   };





//   const checkStrength = (value) => {
//     setPassword(value);
//     if (value.length < 6) {
//       setPasswordStrength("Weak");
//     } else if (
//       value.match(/[A-Z]/) &&
//       value.match(/[0-9]/) &&
//       value.match(/[@$!%*?&]/)
//     ) {
//       setPasswordStrength("Strong");
//     } else {
//       setPasswordStrength("Medium");
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50" style={{ backgroundImage: `url(${assets.bg})` }}>
//       <ToastContainer theme="colored" />
//       <div className="bg-white p-4 rounded-2xl shadow-lg w-full max-w-md">
//         <div className="flex justify-center mb-6">
//           <img
//             src={assets.pro}
//             alt="User"
//             className="h-[100px] w-[100px] rounded-full border-0"
//           />
//         </div>

//         <form className="space-y-4" onSubmit={handleSubmit}>
//           <div>
//             <label className="block text-sm font-medium text-gray-700">Username</label>
//             <input
//               value={username}
//               type="text"
//               placeholder="username"
//               className="w-full rounded-md px-4 py-2 shadow-sm border-gray-300 focus:border-blue-500 focus:outline-none focus:ring focus:ring-blue-200"
//               onChange={(e) => setUsername(e.target.value)}
//               required
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700">Email address</label>
//             <input
//               value={email}
//               type="email"
//               placeholder="info@yourmail.com"
//               className="w-full rounded-md px-4 py-2 shadow-sm border-gray-300 focus:border-blue-500 focus:outline-none focus:ring focus:ring-blue-200"
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//           </div>

//           <div className="relative">
//             <label className="block text-sm font-medium text-gray-700">Password</label>
//             <input
//               value={password}
//               type={showPassword ? "text" : "password"}
//               placeholder="Enter your password"
//               className="w-full rounded-md px-4 py-2 shadow-sm border-gray-300 focus:border-blue-500 focus:outline-none focus:ring focus:ring-blue-200"
//               onChange={(e) => checkStrength(e.target.value)}
//               required
//             />
//             <button
//               type="button"
//               onClick={() => setShowPassword(!showPassword)}
//               className="absolute right-3 top-9 transform -translate-y-1/2 text-gray-500"
//             >
//               {showPassword ? <FaEyeSlash /> : <FaEye />}
//             </button>
//             {password && (
//               <div className={`text-xs mt-1 ${passwordStrength === "Weak"
//                 ? "text-red-500"
//                 : passwordStrength === "Medium"
//                   ? "text-yellow-500"
//                   : "text-green-500"
//                 }`}>
//                 <div className='flex justify-start text-md px-2 items-center'>
//                   Strength: {passwordStrength}
//                 </div>
//               </div>
//             )}
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white rounded-md py-2 hover:bg-blue-700"
//           >
//             Register
//           </button>
//         </form>

//         <div className="flex items-center my-4">
//           <div className="flex-grow border-t border-gray-300"></div>
//           <span className="mx-2 text-gray-400">Or with</span>
//           <div className="flex-grow border-t border-gray-300"></div>
//         </div>

//         <button
//           className="w-full bg-blue-900 text-white rounded-md py-2 flex items-center justify-center space-x-2 hover:bg-blue-950"
//         >
//           <FaGoogle size={18} /> <span>Sign in with Google</span>
//         </button>

//         <p className="text-center text-sm text-gray-600 mt-4">
//           <Link to="/">
//             Already have an account? <span className="text-blue-600 hover:underline">Login</span>
//           </Link>
//         </p>
//       </div>
//     </div>
//   );

// }
// export default Signup;



import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaGoogle, FaEye, FaEyeSlash } from 'react-icons/fa';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { assets } from '../assets/images/assets';
import axios from 'axios';

const Signup = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState("");
  const api = import.meta.env.VITE_API_URL;
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const signupData = { username, email, password };

    try {
      const response = await axios.post(`${api}/api/auth/register`, signupData, { withCredentials: true });
      if (response.status === 201) {
        toast.success("Registration successful!", {
          position: "top-right",
          style: {
            backgroundColor: '#00BFA6',
            color: 'white',
            fontSize: '13px',
            minHeight: '35px',
          },
        });
        setTimeout(() => navigate('/homepage'), 1500);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message, {
        position: "top-right",
        style: {
          backgroundColor: '#e53e3e',
          color: 'white',
          fontSize: '13px',
          minHeight: '35px',
        },
      });
    }
  };

  const checkStrength = (value) => {
    setPassword(value);
    if (value.length < 6) setPasswordStrength("Weak");
    else if (value.match(/[A-Z]/) && value.match(/[0-9]/) && value.match(/[@$!%*?&]/)) setPasswordStrength("Strong");
    else setPasswordStrength("Medium");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#E0F7F4] via-[#F0FAF9] to-[#F9FBFF]">
      <ToastContainer theme="colored" />
      <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-xl w-full max-w-md border border-[#00BFA6]/20">
        
        {/* Profile / Logo */}
        <div className="flex flex-col items-center mb-6">
          <img
            src={assets.pro}
            alt="User"
            className="h-[100px] w-[100px] rounded-full p-2 shadow-md"
          />
          <h2 className="text-2xl font-bold text-gray-800 mt-3">Create Account</h2>
          <p className="text-sm text-gray-500">Sign up to start your HealthMate journey</p>
        </div>

        {/* Form */}
        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Username */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Username</label>
            <input
              value={username}
              type="text"
              placeholder="Your name"
              className="w-full rounded-xl border border-gray-300 px-4 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#00BFA6]"
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Email address</label>
            <input
              value={email}
              type="email"
              placeholder="info@yourmail.com"
              className="w-full rounded-xl border border-gray-300 px-4 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#00BFA6]"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              value={password}
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              className="w-full rounded-xl border border-gray-300 px-4 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#00BFA6]"
              onChange={(e) => checkStrength(e.target.value)}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-9 transform -translate-y-1/2 text-gray-500"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
            {password && (
              <p className={`text-xs mt-1 font-medium ${
                passwordStrength === "Weak" ? "text-red-500" :
                passwordStrength === "Medium" ? "text-yellow-500" : "text-green-500"
              }`}>
                Strength: {passwordStrength}
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-[#00BFA6] text-white rounded-xl py-2 font-semibold hover:bg-[#00997F] transition-all shadow-md"
          >
            Register
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-5">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="mx-2 text-gray-400 text-sm">or continue with</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        {/* Google */}
        <button className="w-full bg-[#1A73E8] text-white rounded-xl py-2 flex items-center justify-center gap-2 hover:bg-[#155AB6] transition-all shadow-md">
          <FaGoogle size={18} /> Sign in with Google
        </button>

        {/* Login Link */}
        <p className="text-center text-sm text-gray-600 mt-4">
          Already have an account?{" "}
          <Link to="/" className="text-[#00BFA6] hover:underline font-medium">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
