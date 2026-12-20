import { nameUpdateSchema } from "@/schema/user";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { toast } from "react-toastify";
import type z from "zod";
import { User2, UserRound } from "lucide-react";
import { useNameUpdateMutation } from "@/stores/slices/userApi";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type FormInput = z.infer<typeof nameUpdateSchema>;

interface NameUpdateFormProps {
  name: string;
}

function NameUpdateForm({ name }: NameUpdateFormProps) {
  const [nameUpdateMutation, { isLoading }] = useNameUpdateMutation();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
  } = useForm<FormInput>({
    resolver: zodResolver(nameUpdateSchema),
    defaultValues: {
      name,
    },
  });

  const submit: SubmitHandler<FormInput> = async (data) => {
    try {
      await nameUpdateMutation(data).unwrap();
      toast.success("Profile Name Updated Successful");
    } catch (error: any) {
      toast.error(error?.data?.message || error.error);
    }
  };

  const watchName = watch("name");

  useEffect(() => {
    reset({ name });
  }, [name]);

  return (
    <Card className="rounded-2xl border-0 shadow-sm w-full">
      <CardHeader className="border-b border-slate-100 px-5 sm:px-7">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
            <User2 className="h-5 w-5" />
          </div>

          <div>
            <CardTitle className="text-xl font-bold text-slate-900">
              Profile Name
            </CardTitle>

            <CardDescription className="mt-1 text-sm text-slate-500">
              You can view or update your profile name here.
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="px-5 sm:px-7">
        <form onSubmit={handleSubmit(submit)}>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">
              Profile Name
            </label>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
              {/* Input Section */}
              <div className="w-full sm:flex-1">
                <div className="relative">
                  <UserRound className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                  <Input
                    type="text"
                    placeholder="Enter your name"
                    className="h-11 w-full pl-10"
                    {...register("name")}
                  />
                </div>

                {/* Error Message */}
                {errors.name && (
                  <p className="mt-2 text-sm font-medium text-red-500">
                    {errors.name.message}
                  </p>
                )}
              </div>

              {/* Update Button */}
              <Button
                type="submit"
                disabled={name === watchName || isLoading}
                className="h-11 w-full shrink-0 px-8 sm:w-auto cursor-pointer transition hover:bg-orange-600 focus:outline-none focus:ring-4 focus:ring-orange-500/20 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Updating..." : "Update"}
              </Button>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

export default NameUpdateForm;
