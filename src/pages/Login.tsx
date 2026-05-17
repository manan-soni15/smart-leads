import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import Input from "../components/common/Input";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import Spinner from "../components/common/Spinner";
import { loginUser } from "../services/api";

interface LoginFormData {
  email: string;
  password: string;
}

function Login() {
  const { register, handleSubmit } =
    useForm<LoginFormData>();

  const { login } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (data: LoginFormData) => {
    try {
      setLoading(true);
      setError("");

      const response = await loginUser(data);

      // real backend later:
      // const response = await loginUser(data);

      login(response.user, response.token);

      navigate("/dashboard");
    } catch {
      setError("Login failed");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Spinner />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-2">
          Smart Leads
        </h1>

        <p className="text-center text-gray-500 mb-6">
          Login to your account
        </p>

        {error && (
          <div className="bg-red-100 text-red-600 p-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-5"
        >
          <Input
            label="Email"
            type="email"
            placeholder="Enter email"
            register={register}
            name="email"
          />

          <Input
            label="Password"
            type="password"
            placeholder="Enter password"
            register={register}
            name="password"
          />

          <button
            type="submit"
            className="bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
          >
            Login
          </button>
        </form>

        <p className="text-center mt-6 text-gray-600">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="text-blue-600 font-semibold"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;