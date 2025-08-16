import React, { useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext";

const Login = () => {
  const { login, googleLogin } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || "/";

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    login(email, password)
      .then((userCredential) => {
        console.log("Logged in:", userCredential.user);
        navigate(from, { replace: true });
      })
      .catch((error) => {
        console.error(error.code, error.message);
      });
  };

  const handleGoogleLogin = () => {
    googleLogin()
      .then((userCredential) => {
        console.log("Google login:", userCredential.user);
        navigate(from, { replace: true });
      })
      .catch((error) => {
        console.error(error.code, error.message);
      });
  };

  return (
    <div className="mx-4 my-8">
      <div className="w-full mx-auto bg-base-300 max-w-md p-4 rounded-md shadow sm:p-8 dark:bg-gray-50 dark:text-gray-800">
        <h2 className="mb-6 text-3xl font-semibold text-center">
          Login to your account
        </h2>

        <form onSubmit={handleLogin} className="space-y-8">
          <div className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm">
                Email address
              </label>
              <input
                type="email"
                name="email"
                id="email"
                placeholder="leroy@jenkins.com"
                className="w-full px-3 py-2 border rounded-md"
              />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <label htmlFor="password" className="text-sm">
                  Password
                </label>
                <a href="#" className="text-xs hover:underline">
                  Forgot password?
                </a>
              </div>
              <input
                type="password"
                name="password"
                id="password"
                placeholder="*****"
                className="w-full px-3 py-2 border rounded-md"
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full btn bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 font-semibold rounded-md"
          >
            Sign in
          </button>
        </form>

        <div className="flex items-center w-full my-4">
          <hr className="w-full" />
          <p className="px-3">OR</p>
          <hr className="w-full" />
        </div>

        <div className="my-6 space-y-4">
          <Link to="/"
            onClick={handleGoogleLogin}
            type="button"
            className="flex btn items-center justify-center w-full h-full p-4 space-x-4 bg-base-100 hover:bg-base-200 border rounded-md"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 32 32"
              className="w-5 h-5 fill-current"
            >
              <path d="M16.318 13.714v5.484h9.078c-0.37 2.354-2.745 6.901-9.078 6.901-5.458 0-9.917-4.521-9.917-10.099s4.458-10.099 9.917-10.099c3.109 0 5.193 1.318 6.38 2.464l4.339-4.182c-2.786-2.599-6.396-4.182-10.719-4.182-8.844 0-16 7.151-16 16s7.156 16 16 16c9.234 0 15.365-6.49 15.365-15.635 0-1.052-0.115-1.854-0.255-2.651z"></path>
            </svg>
            <p>Login with Google</p>
          </Link>
        </div>

        <p className="text-sm text-center">
          Don't have an account?
          <Link
            to="/register"
            className="ml-1 text-orange-600 font-semibold hover:underline"
          >
            Sign up here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
