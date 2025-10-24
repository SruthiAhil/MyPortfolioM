import React, { useState, useEffect, FormEvent } from "react";
import { useNavigate, useLocation } from "react-router-dom";

interface LocationState {
  message?: string;
  error?: string;
}

const LoginForm: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [infoMessage, setInfoMessage] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [email, setEmail] = useState<string>("");

  useEffect(() => {
    const state = location.state as LocationState | null;

    if (state?.message) {
      setInfoMessage(state.message);
      window.history.replaceState({}, document.title);
    }

    if (state?.error) {
      setErrorMessage(state.error);
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);
  type User = {
    id: number;
    email: string;
    fullName: string;
    role: string;
  };
  type LoginResponse = {
    message: string;
    user: User;
  };
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:7000/api/user/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        const data: LoginResponse = await res.json();
        localStorage.setItem("user", data.user.fullName);
        localStorage.setItem("userEmail", data.user.email);
        localStorage.setItem("userId", data.user.id.toString());
        navigate("/dashboard");
      } else {
        setErrorMessage("Login failed. Try again.");
      }
    } catch {
      setErrorMessage("Network error. Please try again.");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 bg-cover bg-center"
      style={{ backgroundImage: "url('/background_up.jpg')" }}
    >
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        {infoMessage && (
          <div className="text-green-600 mb-4">{infoMessage}</div>
        )}
        {errorMessage && (
          <div className="text-red-600 mb-4">{errorMessage}</div>
        )}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <h2 className="text-2xl font-semibold text-center">Login</h2>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
