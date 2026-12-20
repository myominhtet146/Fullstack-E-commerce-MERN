import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import type z from "zod";
import { passwordUpdateSchema } from "@/schema/user";
import { usePasswordUpdateMutation } from "@/stores/slices/userApi";
import { toast } from "react-toastify";
import { useState } from "react";

type FormInput = z.infer<typeof passwordUpdateSchema>;

function PasswordUpdateForm() {
  const [passwordUpdateMutation, {isLoading}] = usePasswordUpdateMutation();
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset, watch} = useForm<FormInput>({
      resolver: zodResolver(passwordUpdateSchema),
      defaultValues: {
        oldPassword : "",
        newPassword : "",
        confirmPassword : "",
      },
    });
  
    const submit: SubmitHandler<FormInput> = async (data) => {
      try {
        await passwordUpdateMutation({
          oldPassword : data.oldPassword,
          newPassword : data.confirmPassword
        }).unwrap();
        reset();
        toast.success("Password Updated Successful");
      } catch (error: any) {
        toast.error(error?.data?.message || error.error);
      }
    };

    const watchNewPassword = watch("newPassword");
    const watchConfirmPassword = watch("confirmPassword");

    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

  return (
    <Card className="rounded-2xl border-0 shadow-sm w-full">
      <CardHeader className="border-b border-slate-100 px-5 sm:px-7">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
            <LockKeyhole className="h-5 w-5" />
          </div>

          <div>
            <CardTitle className="text-xl font-bold text-slate-900">
              Change Password
            </CardTitle>

            <CardDescription className="mt-1 text-sm text-slate-500">
                Update your password to keep your account secure.
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="px-5 sm:px-7">
        <form onSubmit={handleSubmit(submit)} className="space-y-5">

          {/* Old Password */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              Old Password
            </label>

            {/* Input Section */}
            <div className="w-full sm:flex-1">
              <div className="relative">
                <LockKeyhole className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                <Input
                  type={showCurrent ? "text" : "password"}
                  placeholder="Enter your password"
                  className="h-11 w-full pl-10"
                  {...register("oldPassword")}
                />

                <button
                  type="button"
                  onClick={() => setShowCurrent(!showCurrent)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  aria-label="Toggle current password visibility"
                >
                  {showCurrent ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Error Message */}
              {errors.oldPassword && (
                <p className="mt-2 text-sm font-medium text-red-500">
                  {errors.oldPassword.message}
                </p>
              )}
            </div> 
          </div>

          {/* New Password */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              New Password
            </label>

            {/* Input Section */}
            <div className="w-full sm:flex-1">
              <div className="relative">
                <LockKeyhole className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                <Input
                  type={showNew ? "text" : "password"}
                  placeholder="Enter your password"
                  className="h-11 w-full pl-10"
                  {...register("newPassword")}
                />

                <button
                  type="button"
                  onClick={() => setShowNew(!showNew)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  aria-label="Toggle current password visibility"
                >
                  {showNew ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Error Message */}
              {errors.newPassword && (
                <p className="mt-2 text-sm font-medium text-red-500">
                  {errors.newPassword.message}
                </p>
              )}
            </div> 
          </div>

          {/* Confirm Password */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              Confirm Password
            </label>

            {/* Input Section */}
            <div className="w-full sm:flex-1">
              <div className="relative">
                <LockKeyhole className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                <Input
                  type={showConfirm ? "text" : "password"}
                  placeholder="Enter your password"
                  className="h-11 w-full pl-10"
                  {...register("confirmPassword")}
                />

                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  aria-label="Toggle current password visibility"
                >
                  {showConfirm ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Error Message */}
              {errors.confirmPassword && (
                <p className="mt-2 text-sm font-medium text-red-500">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div> 
          </div>

          {/* Update Button */}
          <Button
            type="submit"
            disabled={watchNewPassword !== watchConfirmPassword || isLoading}
            className="h-11 w-full shrink-0 px-8 sm:w-auto cursor-pointer transition hover:bg-orange-600 focus:outline-none focus:ring-4 focus:ring-orange-500/20 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Updating..." : "Update"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

export default PasswordUpdateForm