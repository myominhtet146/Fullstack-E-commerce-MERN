import { toast } from "react-toastify";
import { Camera } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  useAvatorUploadMutation,
  useCurrentUserQuery,
} from "@/stores/slices/userApi";

import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useRef, useState } from "react";
import EmailUpdateForm from "@/components/profile/EmailUpdateForm";
import Loader from "@/components/Loader";
import NameUpdateForm from "@/components/profile/NameUpdateForm";
import PasswordUpdateForm from "@/components/profile/PasswordUpdateForm";
import ResetPasswordForm from "@/components/profile/ResetPasswordForm";

function Profile() {
  const {
    data: userInfo,
    refetch,
    isLoading: isGetting,
  } = useCurrentUserQuery();
  const [avator, setAvator] = useState<string | null>(null);
  const [avatorUploadMutation, { isLoading }] = useAvatorUploadMutation();
  const inputRef = useRef<HTMLInputElement | null>(null);

  const imageChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (reader.readyState === 2) {
        setAvator(reader.result as string);
      }
    };
    reader.readAsDataURL(e.target.files![0]);
  };

  const avatorUploadHandler = async () => {
    if (!avator) {
      toast.warning("Please select your avator first.");
      return;
    }

    try {
      await avatorUploadMutation({ image_url: avator });
      setAvator(null);
      if (inputRef.current) {
        inputRef.current.value = "";
      }
      refetch();
      toast.success("Avator Upload Successful.");
    } catch (error: any) {
      toast.error(error?.data?.message || error.error);
    }
  };

  return (
    <>
      {isGetting ? (
        <Loader />
      ) : (
        <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl">
            {/* Page heading */}
            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">
                Account Settings
              </p>

              <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                My Profile
              </h1>

              <p className="mt-2 text-sm text-slate-500 sm:text-base">
                Manage your personal information and account security.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {/* Avatar card */}
              <Card className="flex h-fit w-full overflow-hidden rounded-2xl border-0 shadow-sm lg:col-span-1">
                <CardContent className="flex flex-col items-center p-6 sm:p-8">
                  <div className="relative">
                    <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-violet-100 shadow-md sm:h-32 sm:w-32">
                      <Avatar className="h-28 w-28">
                        <AvatarImage
                          src={avator ?? userInfo?.avator?.[0]?.url ?? ""}
                          className="object-cover"
                        />
                        {!userInfo?.avator?.[0]?.url && (
                          <AvatarFallback>
                            {userInfo?.name.slice(0, 3) ?? "USER"}
                          </AvatarFallback>
                        )}
                      </Avatar>
                    </div>

                    <button
                      type="button"
                      onClick={() => inputRef.current?.click()}
                      aria-label="Choose profile image"
                      className="absolute bottom-1 right-1 flex h-10 w-10 items-center justify-center rounded-full border-4 border-white bg-violet-600 text-white transition hover:bg-violet-700 cursor-pointer"
                    >
                      <Camera className="h-4 w-4" />
                    </button>
                  </div>

                  <h2 className="mt-5 wrap-break-word text-center text-xl font-bold text-slate-900">
                    {userInfo?.name}
                  </h2>

                  <p className="mt-1 max-w-full break-all text-center text-sm text-slate-500">
                    {userInfo?.email}
                  </p>

                  <p className="mt-1 max-w-full break-all text-center text-sm text-slate-500">
                    {userInfo?.role}
                  </p>

                  <p className="mt-5 text-center text-xs leading-5 text-slate-500">
                    JPG, PNG, or WEBP. Maximum size: 5 MB.
                  </p>

                  <Input
                    type="file"
                    ref={inputRef}
                    accept="images/*"
                    className="my-3"
                    onChange={imageChangeHandler}
                  />

                  <Button
                    type="button"
                    onClick={avatorUploadHandler}
                    disabled={isLoading || !avator}
                    className="w-full bg-violet-600 hover:bg-violet-700"
                  >
                    {isLoading ? "Uploading Photo..." : "Upload Photo"}
                  </Button>
                </CardContent>
              </Card>

              {/* Profile Name and Email form */}
              <div className="flex flex-col gap-10 col-span-2">
                <NameUpdateForm name={userInfo?.name!}/> 
                <EmailUpdateForm email={userInfo?.email!} />                
              </div>

              {/* password form       */}
              <div className="lg:col-span-3 my-3">
                <PasswordUpdateForm /> 
              </div>
            </div>
            <ResetPasswordForm email={userInfo?.email!}/>
          </div>
        </main>
      )}
    </>
  );
}

export default Profile;
