import { useForgotPasswordMutation } from "@/stores/slices/userApi";
import { Button } from "../ui/button";
import { toast } from "react-toastify";

interface ForgotPasswordProps {
  email: string;
}

function ResetPasswordForm({ email }: ForgotPasswordProps) {
  const [forgotPasswordMutation, { isLoading }] = useForgotPasswordMutation();

  const forgotPasswordHandler = async () => {
    try {
      const res = await forgotPasswordMutation({ email }).unwrap();
      toast.success(res.message);
    } catch (error: any) {
      toast.error(error?.message || error.error);
    }
  };
  return (
    <Button onClick={forgotPasswordHandler} disabled={isLoading}
        className="h-11 w-full px-8 sm:w-auto cursor-pointer transition hover:bg-orange-600 focus:outline-none focus:ring-4 focus:ring-orange-500/20 disabled:cursor-not-allowed disabled:opacity-60"
    >
      Change Password
    </Button>
  );
}

export default ResetPasswordForm;
