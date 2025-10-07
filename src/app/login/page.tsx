// "use client";

// import React, { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";

// export default function Login() {
//   const [username, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [otp, setOtp] = useState("");
//   const router = useRouter();

//   useEffect(() => {
//     const cookies = document.cookie.split("; ").reduce((acc, current) => {
//       const [name, value] = current.split("=");
//       acc[name.trim()] = value;
//       return acc;
//     }, {} as Record<string, string>);

//     if (cookies.authToken || localStorage.getItem("authToken")) {
//       router.replace("/dashboard");
//     }
//   }, [router]);

//   const login = (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     // Simulate successful login by creating a fake token
//     const fakeToken = btoa(`${username}:${password}`); // simple Base64 token
//     document.cookie = `authToken=${fakeToken}; path=/; max-age=86400`;
//     localStorage.setItem("authToken", fakeToken);

//     alert("Login successful!");
//     router.push("/dashboard");
//   };

//   return (
//     <div className="min-h-screen flex">
//       {/* Left side image */}
//       <div
//         className="hidden md:flex w-1/2 bg-cover bg-center"
//         style={{ backgroundImage: "url('/images/bg.png')" }}
//       />
//       {/* Right side login form */}
//       <div className="flex w-full md:w-1/2 items-center justify-center bg-gray-200 px-6">
//         <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
//           <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Login</h2>
//           <form onSubmit={login} className="space-y-5">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">UserName</label>
//               <input
//                 type="text"
//                 value={username}
//                 onChange={(e) => setEmail(e.target.value)}
//                 placeholder="Enter your email"
//                 className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 required
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
//               <input
//                 type="password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 placeholder="Enter your password"
//                 className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 required
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">OTP</label>
//               <input
//                 type="text"
//                 value={otp}
//                 onChange={(e) => setOtp(e.target.value)}
//                 placeholder="Enter OTP"
//                 className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 required
//               />
//             </div>
//             <button
//               type="submit"
//               className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-300"
//             >
//               Login
//             </button>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }



"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  // Pre-set dummy credentials
  const DUMMY_EMAIL = "user@example.com";
  const DUMMY_PASSWORD = "123456";
  const DUMMY_OTP = "000000";

  const [username, setUsername] = useState(DUMMY_EMAIL);
  const [password, setPassword] = useState(DUMMY_PASSWORD);
  const [otp, setOtp] = useState(DUMMY_OTP);

  const router = useRouter();

  useEffect(() => {
    const cookies = document.cookie.split(";").reduce((acc, current) => {
      const [name, value] = current.split("=");
      acc[name.trim()] = value;
      return acc;
    }, {} as Record<string, string>);

    if (cookies.authToken || localStorage.getItem("authToken")) {
      router.replace("/dashboard");
    }
  }, [router]);

  const login = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Check against dummy credentials
    if (username === DUMMY_EMAIL && password === DUMMY_PASSWORD && otp === DUMMY_OTP) {
      const fakeToken = btoa(`${username}:${password}`); // simple Base64 token
      document.cookie = `authToken=${fakeToken}; path=/; max-age=86400`;
      localStorage.setItem("authToken", fakeToken);

      alert("Login successful!");
      router.push("/dashboard");
    } else {
      alert("Invalid credentials or OTP!");
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left side image */}
      <div
        className="hidden md:flex w-1/2 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/bg.png')" }}
      />
      {/* Right side login form */}
      <div className="flex w-full md:w-1/2 items-center justify-center bg-gray-200 px-6">
        <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Login</h2>
          <form onSubmit={login} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">UserName</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">OTP</label>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="Enter OTP"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-300"
            >
              Login
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}
