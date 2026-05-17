import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import Input from "../components/common/Input";
import { useState } from "react";
import Spinner from "../components/common/Spinner";
import { registerUser } from "../services/api";
interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  role: "Admin" | "Sales";
}

function Register() {
  const { register, handleSubmit } =
    useForm<RegisterFormData>();

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (
    data: RegisterFormData
  ) => {
    try {
      setLoading(true);
      setError("");

      await registerUser(data);
navigate("/");
    } catch {
      setError("Registration failed");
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
          Create your account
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
            label="Full Name"
            placeholder="Enter full name"
            register={register}
            name="name"
          />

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

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700">
              Role
            </label>

            <select
              {...register("role")}
              className="w-full rounded-lg border border-gray-300 px-4 py-3"
            >
              <option value="Sales">Sales</option>
              <option value="Admin">Admin</option>
            </select>
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
          >
            Register
          </button>
        </form>

        <p className="text-center mt-6 text-gray-600">
          Already have an account?{" "}
          <Link
            to="/"
            className="text-blue-600 font-semibold"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;