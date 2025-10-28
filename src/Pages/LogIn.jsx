import { useState } from "react";
import { logReg } from "../services/api";

const LogIn = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await logReg.login(formData);
      console.log("Login successful:", res);

      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
      }
      alert("Login successful ✅");
    } catch (err) {
      console.error(err);
      setError(err?.response?.data?.message || "Login failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="relative py-3 pt-48 sm:max-w-xs sm:mx-auto">
        <div className="min-h-96 px-8 py-6 mt-4 text-left bg-white dark:bg-gray-900 rounded-xl shadow-lg">
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col justify-center items-center h-full select-none">
              <div className="flex flex-col items-center justify-center gap-2 mb-8">
                <div className="w-8 h-8 bg-gray-700"></div>
                <p className="m-0 text-[16px] font-semibold dark:text-white">
                  Login to your Account
                </p>
                <span className="m-0 text-xs max-w-[90%] text-center text-[#8B8E98]">
                  Get started with our app, just start section and enjoy experience.
                </span>
              </div>

              {error && (
                <div className="text-red-500 text-sm mb-2">{error}</div>
              )}

              {/* Email */}
              <div className="w-full flex flex-col gap-2 mb-4">
                <label className="font-semibold text-xs text-gray-400">Email</label>
                <input
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                  type="email"
                  className="border rounded-lg px-3 py-2 text-sm w-full outline-none dark:border-gray-500 dark:bg-gray-900"
                  required
                />
              </div>

              {/* Password */}
              <div className="w-full flex flex-col gap-2 mb-4">
                <label className="font-semibold text-xs text-gray-400">Password</label>
                <input
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  type="password"
                  className="border rounded-lg px-3 py-2 text-sm w-full outline-none dark:border-gray-500 dark:bg-gray-900"
                  required
                />
              </div>

              {/* Login Button */}
              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="py-1 px-8 bg-blue-500 hover:bg-blue-800 focus:ring-offset-blue-200 text-white w-full transition ease-in duration-200 text-center text-base font-semibold shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 rounded-lg cursor-pointer select-none"
                >
                  {loading ? "Logging in..." : "Login"}
                </button>
              </div>

              {/* Signup Link */}
              <p className="mt-6 text-center text-sm text-gray-600">
                Don't have an account?
                <a href="/register" className="ml-1 font-bold text-cyan-500">
                  Sign up
                </a>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LogIn;
