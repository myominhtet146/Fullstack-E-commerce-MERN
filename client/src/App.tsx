
function App() {
  return (
    <div className="text-center">App</div>
  )
}

export default App


// import { updateProfileSchema } from "@/schema/auth";
// import type { RootState } from "@/stores"
// import { setUserInfo } from "@/stores/slices/auth";
// import { useUpdateProfileMutation } from "@/stores/slices/userApi";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { useForm, type SubmitHandler } from "react-hook-form";
// import { useDispatch, useSelector } from "react-redux"
// import { toast } from "react-toastify";
// import type z from "zod";

// type FormInputs = z.infer<typeof updateProfileSchema>

// function Profile() {
//   const userInfo = useSelector((state:RootState)=> state.auth.userInfo);
//   const [updateProfile, {isLoading}] = useUpdateProfileMutation();
//   const dispatch = useDispatch();

//   const {register, handleSubmit, formState : {errors, isSubmitting}} = useForm<FormInputs>({
//     resolver : zodResolver(updateProfileSchema),
//     defaultValues : {
//       name : userInfo?.name,
//       email : userInfo?.email,
//     }
//   });

//   const submit:SubmitHandler<FormInputs> = async(data)=>{
//     try {
//       const res = await updateProfile(data).unwrap();
//       dispatch(setUserInfo({...userInfo!,...res}));
//       toast.success("Profile Update Successful!");
//     } catch (error : any) {
//       toast.error(error?.data?.message || error.error)
//     }
//   }

//   return (
//     <section>
//       <h2>Account Setting</h2>
//       <p>You can upload own avator and edit your infomation</p>
//       <div>
//         <p>Name : {userInfo?.name}</p>
//         <p>Email : {userInfo?.email}</p>
//         <p>Role : {userInfo?.role}</p>
//       </div>

//       <div className="min-h-72 my-20">
//         <div className="w-full font-serif max-w-md mx-auto shadow-xl rounded-2xl border border-slate-100 p-8 space-y-6">
            
//             <div className="text-center space-y-2">
//                 <h2 className="text-3xl font-bold text-slate-900 tracking-tight">My Profile</h2>
//                 <p className="text-sm text-slate-500">Enter your details to update!</p>
//             </div>

//             <form className="flex flex-col space-y-3" onSubmit={handleSubmit(submit)}>
//                 <div>
//                     <label htmlFor="name" className="text-sm font-semibold text-slate-700 ">Name</label>
//                     <input type="text" placeholder="Enter your name" className="border p-2.5 mb-2 mt-3 rounded-lg w-full text-sm font-medium text-gray-600 bg-slate-50/50 focus:outline-none" {...register("name")}/>
//                     {errors.name && <span className="text-red-500 text-sm font-medium">{errors.name.message}</span>}
//                 </div>
                
//                 <div>
//                     <label htmlFor="email" className="text-sm font-semibold text-slate-700">Email</label>
//                     <input type="email" placeholder="example@gmail.com" className="border p-2.5 mb-2 mt-3 rounded-lg w-full text-sm font-medium text-gray-600 bg-slate-50/50 focus:outline-none" {...register("email")} />
//                     {errors.email && <span className="text-red-500 text-sm font-medium">{errors.email.message}</span>}
//                 </div>

//                 <div>
//                     <label htmlFor="password" className="text-sm font-semibold text-slate-700">Password</label>
//                     <input type="password" placeholder="Enter your password" className="border p-2.5 mb-2 mt-3 rounded-lg w-full text-sm font-medium text-gray-600 bg-slate-50/50 focus:outline-none" {...register("password")} />
//                     {errors.password && <span className="text-red-500 text-sm font-medium">{errors.password.message}</span>}
//                 </div>

//                 <button 
//                     type="submit" 
//                     className="bg-black p-2.5 text-white rounded-3xl my-3 cursor-pointer" 
//                     disabled={isSubmitting || isLoading}
//                 >
//                     {isSubmitting ? "Update Profile..." : "Update Profile"}
//                 </button>
//             </form>
//         </div>
//     </div>
//     </section>
//   )
// }

// export default Profile