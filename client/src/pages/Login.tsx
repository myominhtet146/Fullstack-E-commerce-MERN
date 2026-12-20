import type z from "zod";
import { loginSchema } from "../schema/auth";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, CheckCircle2, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { useLoginMutation } from "@/stores/slices/userApi";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/stores";
import { setUserInfo } from "@/stores/slices/auth";

type FormInputs = z.infer<typeof loginSchema>;

function Login() {
  const [loginMutation, {isLoading}] = useLoginMutation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const userInfo = useSelector((state:RootState)=> state.auth.userInfo);

  const {
      register,
      handleSubmit,
      formState: { errors, isSubmitting },
      reset,
    } = useForm<FormInputs>({
      resolver: zodResolver(loginSchema),
    });
  
    const submit: SubmitHandler<FormInputs> = async(data) => {
      try {
        const res = await loginMutation(data).unwrap();
        dispatch(setUserInfo(res));
        reset();
        toast.success("Login Successful.");
        navigate("/");
      } catch (error : any) {
        toast.error(error?.data?.message || error.error)
      }
    };

    useEffect(()=>{
      if(userInfo){
        navigate("/");
      }
    },[navigate,userInfo])

    const [showPassword, setShowPassword] = useState(false);
    
    const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3 px-11 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10";
  
  return (
    <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#f7f5f2] px-4 py-10 sm:px-6 lg:px-8">
      {/* Decorative background */}
      <div className="pointer-events-none absolute -left-24 -top-24 -z-10 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 -z-10 h-80 w-80 rounded-full bg-rose-200/40 blur-3xl" />

      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-white bg-white shadow-2xl shadow-slate-900/10 lg:grid-cols-2">
        {/* Brand panel: desktop only */}
        <section className="relative hidden min-h-170 flex-col justify-between overflow-hidden bg-slate-950 p-10 text-white lg:flex xl:p-12">
          <div className="absolute inset-0 bg-linear-to-br from-slate-950 via-slate-900 to-orange-950" />
          <div className="absolute -right-20 top-24 h-64 w-64 rounded-full border border-white/10" />
          <div className="absolute -right-10 top-36 h-44 w-44 rounded-full border border-white/10" />

          <div className="relative z-10">
            <Link
              to="/"
              className="text-2xl font-black tracking-[0.2em]"
            >
              FASHION<span className="text-orange-400"> VIBE.</span>
            </Link>

            <p className="mt-3 text-sm text-slate-300">
              Find your style. Define your vibe.
            </p>
          </div>

          <div className="relative z-10 max-w-sm">
            <span className="mb-5 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-widest text-orange-200">
              WELCOME BACK
            </span>

            <h1 className="text-4xl font-bold leading-tight xl:text-5xl">
              Your next
              <span className="mt-2 block text-orange-400">
                favorite look awaits.
              </span>
            </h1>

            <p className="mt-5 text-sm leading-7 text-slate-300">
              Sign in to explore the latest collections,
              revisit your favorites, and continue your
              fashion journey.
            </p>

            <div className="mt-8 flex items-center gap-3 text-sm text-slate-200">
              <CheckCircle2 className="h-5 w-5 text-orange-400" />
              <span>Your style, all in one place</span>
            </div>

            <div className="mt-3 flex items-center gap-3 text-sm text-slate-200">
              <CheckCircle2 className="h-5 w-5 text-orange-400" />
              <span>A shopping experience made for you</span>
            </div>
          </div>

          <p className="relative z-10 text-xs text-slate-400">
            © 2026 FASHION VIBE. All rights reserved.
          </p>
        </section>

        {/* Login form */}
        <section className="flex items-center justify-center px-5 py-8 sm:px-10 sm:py-12 lg:px-10 xl:px-14">
          <div className="w-full max-w-md">
            <Link
              to="/"
              className="mb-8 inline-block text-lg font-black tracking-widest text-slate-900 lg:hidden"
            >
              FASHION<span className="text-orange-600"> VIBE.</span>
            </Link>

            <div className="mb-8">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
                Welcome back
              </p>

              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Login to your account
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Enter your details below to access your account.
              </p>
            </div>

            <form
              onSubmit={handleSubmit(submit)}
              noValidate
              className="space-y-5"
            >
              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Email address
                </label>

                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    aria-invalid={!!errors.email}
                    {...register("email")}
                    className={`${inputClass} ${
                      errors.email
                        ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
                        : ""
                    }`}
                  />
                </div>

                {errors.email && (
                  <p className="mt-1.5 text-xs font-medium text-red-500">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label
                    htmlFor="password"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Password
                  </label>

                  <Link
                    to="/forgot-password"
                    className="text-xs font-semibold text-slate-500 transition hover:text-orange-600"
                  >
                    Forgot password ?
                  </Link>
                </div>

                <div className="relative">
                  <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    aria-invalid={!!errors.password}
                    {...register("password")}
                    className={`${inputClass} ${
                      errors.password
                        ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
                        : ""
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword((prev) => !prev)
                    }
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {errors.password && (
                  <p className="mt-1.5 text-xs font-medium text-red-500">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Remember me */}
              <label className="flex w-fit cursor-pointer items-center gap-2.5 text-sm text-slate-600">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-slate-300 accent-orange-600 focus:ring-orange-500"
                />
                Remember me
              </label>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting || isLoading}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition hover:bg-orange-600 focus:outline-none focus:ring-4 focus:ring-orange-500/20 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Logging in..." : "Login"}

                {!isSubmitting && (
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                )}
              </button>

              <p className="text-center text-sm text-slate-500">
                Don't have an account?{" "}
                <Link
                  to="/register"
                  className="font-bold text-slate-900 underline-offset-4 transition hover:text-orange-600 hover:underline"
                >
                  Create account
                </Link>
              </p>
            </form>

            <p className="mt-8 text-center text-xs leading-5 text-slate-400">
              Securely access your FASHION VIBE account.
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}

export default Login