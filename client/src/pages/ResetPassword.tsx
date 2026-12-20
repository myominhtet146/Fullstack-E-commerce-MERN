
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type z from "zod";

import {
  LockKeyhole,
  Eye,
  EyeOff,
  ShieldCheck,
  X,
  CircleCheck,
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

import { useLogoutMutation, useResetPasswordMutation } from "@/stores/slices/userApi";
import { resetPasswordSchema } from "@/schema/auth";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { clearUserInfo } from "@/stores/slices/auth";

type FormInput = z.infer<typeof resetPasswordSchema>;

function ResetPassword() {
  const navigate = useNavigate();
  const params = useParams();
  const dispatch = useDispatch();
  const [resetPasswordMutation, { isLoading }] = useResetPasswordMutation();
  const [logoutMutation] = useLogoutMutation();

  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
    reset,
  } = useForm<FormInput>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      newPassword: "",
      confirmPassword: "",
    },
  });

  const watchNewPassword = watch("newPassword") || "";
  const watchConfirmPassword = watch("confirmPassword") || "";

  const submit: SubmitHandler<FormInput> = async (data) => {
    try {
      const res = await resetPasswordMutation({
        newPassword : data.newPassword,
        token : params.id!
      }).unwrap();
      await logoutMutation({});
      dispatch(clearUserInfo());
      reset();
      toast.success(res.message);
      navigate("/");
    } catch (error : any) {
      toast.error(error?.data?.message || error.error)
    }
  };

  const passwordsMatch = watchNewPassword === watchConfirmPassword;

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-50 px-4 py-10 sm:px-6 lg:py-14 rounded-2xl">  
      <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-violet-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-orange-100/50 blur-3xl" />

      <div className="relative z-10 w-full max-w-lg">
        <Card className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-xl shadow-slate-200/60">
          <CardHeader className="px-6 pb-4 pt-8 text-center sm:px-10 sm:pt-10">

            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-violet-600 shadow-sm">
              <ShieldCheck className="h-8 w-8" />
            </div>

            <CardTitle className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Reset Your Password
            </CardTitle>

            <CardDescription className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-500">
              Create a new password for your account.
              Make sure it is strong and secure.
            </CardDescription>
          </CardHeader>

          <CardContent className="px-6 pb-8 sm:px-10 sm:pb-10">

              <form onSubmit={handleSubmit(submit)} className="space-y-6">

                {/* New Password */}
                <div className="space-y-2">
                  <label
                    htmlFor="newPassword"
                    className="text-sm font-semibold text-slate-700"
                  >
                    New Password
                  </label>

                  <div className="relative my-2">
                    <LockKeyhole className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                    <Input
                      type={showNew ? "text" : "password"}
                      placeholder="Enter your new password"
                      className="h-12 rounded-xl pl-10 pr-11"
                      {...register("newPassword")}
                    />

                    <button
                      type="button"
                      onClick={() => setShowNew(!showNew)}
                      aria-label="Toggle new password visibility"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-violet-600"
                    >
                      {showNew ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  {errors.newPassword && (
                    <p className="text-xs font-medium text-red-500">
                      {errors.newPassword.message}
                    </p>
                  )}
                </div>

                {/* Confirm Password */}
                <div className="space-y-2">
                  <label
                    htmlFor="confirmPassword"
                    className="text-sm font-semibold text-slate-700"
                  >
                    Confirm New Password
                  </label>

                  <div className="relative my-2">
                    <LockKeyhole className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                    <Input
                      type={showConfirm ? "text" : "password"}
                      placeholder="Re-enter your new password"
                      className="h-12 rounded-xl pl-10 pr-11"
                      {...register("confirmPassword")}
                    />

                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      aria-label="Toggle confirm password visibility"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-violet-600"
                    >
                      {showConfirm ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  {errors.confirmPassword && (
                    <p className="text-xs font-medium text-red-500">
                      {errors.confirmPassword.message}
                    </p>
                  )}

                  {!errors.confirmPassword &&
                    watchConfirmPassword.length > 0 && (
                      <div
                        className={`flex items-center gap-2 text-xs font-medium ${
                          passwordsMatch
                            ? "text-green-600"
                            : "text-red-500"
                        }`}
                      >
                        {passwordsMatch ? (
                          <CircleCheck className="h-3.5 w-3.5" />
                        ) : (
                          <X className="h-3.5 w-3.5" />
                        )}

                        {passwordsMatch
                          ? "Passwords match"
                          : "Passwords do not match"}
                      </div>
                    )}
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={watchNewPassword !== watchConfirmPassword}
                  className="h-12 w-full rounded-xl bg-violet-600 text-sm font-semibold text-white shadow-md shadow-violet-200 transition hover:bg-violet-700 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isSubmitting || isLoading
                    ? "Changing Password..."
                    : "Change Password"}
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

export default ResetPassword;