import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Droplet, ShieldCheck } from "lucide-react";

const Login = () => {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      await login(phone, password);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to login");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-rose-100 p-3 rounded-full mb-4">
            <Droplet size={32} className="text-rose-600 fill-current" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 text-center">
            Admin Portal
          </h2>
          <p className="text-slate-500 text-sm mt-2 text-center">
            Secure login to the e-Blood Bank system
          </p>
        </div>

        {error && (
          <div className="bg-rose-50 text-rose-600 p-3 rounded-lg text-sm font-semibold mb-6 text-center border border-rose-100">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            {/* Added htmlFor attribute */}
            <label
              htmlFor="phoneInput"
              className="text-sm font-semibold text-slate-600"
            >
              Registered Phone Number
            </label>
            <input
              id="phoneInput" /* Added matching id attribute */
              type="text"
              className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:border-rose-600 focus:ring-4 focus:ring-rose-600/10 transition-all"
              placeholder="e.g. 9876543210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            {/* Added htmlFor attribute */}
            <label
              htmlFor="passwordInput"
              className="text-sm font-semibold text-slate-600"
            >
              Password
            </label>
            <input
              id="passwordInput" /* Added matching id attribute */
              type="password"
              className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:border-rose-600 focus:ring-4 focus:ring-rose-600/10 transition-all"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="mt-2 w-full bg-rose-600 hover:bg-rose-700 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-70"
          >
            <ShieldCheck size={20} />
            {isLoading ? "Authenticating..." : "Login securely"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
