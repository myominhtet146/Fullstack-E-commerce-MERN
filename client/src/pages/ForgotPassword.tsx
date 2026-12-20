import { useNavigate } from "react-router-dom";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type z from "zod";

import {
  ShieldCheck,
  Mail,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { useForgotPasswordMutation } from "@/stores/slices/userApi";
import { forgotPasswordSchema } from "@/schema/auth";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import type { RootState } from "@/stores";
import { useEffect } from "react";

type FormInput = z.infer<typeof forgotPasswordSchema>;

function ForgotPassword() {
  const navigate = useNavigate();
  const userInfo = useSelector((state : RootState)=> state.auth.userInfo);
  const [forgotPasswordMutation, { isLoading }] = useForgotPasswordMutation();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }, reset
  } = useForm<FormInput>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email : "",
    },
  });

  const submit: SubmitHandler<FormInput> = async (data) => {
    try {
      await forgotPasswordMutation(data).unwrap();
      reset();
      toast.success("Email send.");
    } catch (error : any) {
      toast.error(error?.data?.message || error.error)
    }
  };

  useEffect(()=>{
    if(userInfo){
        navigate("/");
    }
  }, [navigate, userInfo]);

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-50 px-4 py-5 sm:px-6 rounded-2xl">  
      <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-violet-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-orange-100/50 blur-3xl" />

      <div className="relative z-10 w-full max-w-lg">
        <Card className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-xl shadow-slate-200/60">
          <CardHeader className="px-6 pb-4 pt-8 text-center sm:px-10">

            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-violet-600 shadow-sm">
              <ShieldCheck className="h-8 w-8" />
            </div>

            <CardTitle className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Forgot Password
            </CardTitle>

            <CardDescription className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-500">
              Create a new password for your account.
              Make sure it is strong and secure.
            </CardDescription>
          </CardHeader>

          <CardContent className="px-6 pb-8 sm:px-10 sm:pb-10">

              <form onSubmit={handleSubmit(submit)} className="space-y-4">

                {/* Email */}
                <div className="space-y-2">
                  <label
                    className="text-sm font-semibold text-slate-700"
                  >
                    Email Address
                  </label>

                  <div className="relative my-2">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                    <Input
                      type="email"
                      placeholder="Enter your email"
                      className="h-12 rounded-xl pl-10 pr-11"
                      {...register("email")}
                    />
                  </div>

                  {errors.email && (
                    <p className="text-xs font-medium text-red-500">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="h-12 w-full rounded-xl bg-violet-600 text-sm font-semibold text-white shadow-md shadow-violet-200 transition hover:bg-violet-700 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isSubmitting || isLoading
                    ? "Forgot Password..."
                    : "Forgot Password"}
                </Button>

                <p className="text-center text-xs leading-5 text-slate-400">
                  Your password will be updated securely.
                  You can sign in with your new password afterward.
                </p>
              </form>
          </CardContent>
        </Card>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} FASHION VIBE. All rights reserved.
        </p>
      </div>
    </main>
  );
}

export default ForgotPassword;