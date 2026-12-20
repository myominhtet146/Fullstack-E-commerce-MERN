import type { User } from "@/types/user";
import { apiSlice } from "./api"

interface loginInput {
    email : string;
    password : string;
}

interface registerInput extends loginInput {
    name : string;
}

interface avatorUploadInput {
    image_url : string
}

interface updateEmailInput {
    email : string;
}

interface updateNameInput {
    name : string;
}

interface updatePasswordInput {
    oldPassword : string;
    newPassword : string;
}

interface forgotPasswordInput {
    email : string;
}
interface resetPasswordInputs {
    token : string;
    newPassword : string;
}

export const userApiSlice = apiSlice.injectEndpoints({
    endpoints : (builder)=>({
        register : builder.mutation({
            query : (data : registerInput)=>({
                url : "/register",
                method : "post",
                body : data,
            }),
            invalidatesTags : ["User"]
        }),
        login : builder.mutation({
            query : (data : loginInput)=>({
                url : "/login",
                method : "post",
                body : data,
            }),
            invalidatesTags : ["User"]
        }),
        logout : builder.mutation({
            query : ()=>({
                url : "/logout",
                method : "delete",
            }),
            invalidatesTags : ["User"]
        }),
        currentUser : builder.query<User, void>({
            query : ()=>({
                url : "/me",
                method : "get",
            }),
            providesTags : ["User"],
        }),
        avatorUpload : builder.mutation({
            query : (data : avatorUploadInput)=>({
                url : "/upload",
                method : "post",
                body : data,
            }),
            invalidatesTags : ["User"],
        }),
        emailUpdate : builder.mutation({
            query : (data : updateEmailInput)=>({
                url : "/update-email",
                method : "post",
                body : data,
            }),
            invalidatesTags : ["User"],
        }),
        nameUpdate : builder.mutation({
            query : (data : updateNameInput)=>({
                url : "/update-name",
                method : "post",
                body : data,
            }),
            invalidatesTags : ["User"]
        }),
        passwordUpdate : builder.mutation({
            query : (data : updatePasswordInput)=>({
                url : "/update-password",
                method : "post",
                body : data,
            })
        }),
        forgotPassword : builder.mutation({
            query : (data : forgotPasswordInput)=>({
                url : "/forgot-password",
                method : "post",
                body : data,
            })
        }),
        resetPassword : builder.mutation({
            query : (data : resetPasswordInputs)=>({
                url : `/reset-password/${data.token}`,
                method : "post",
                body : { newPassword : data.newPassword},
            })
        })
    })
})

export const {useRegisterMutation, useLoginMutation, useLogoutMutation, useCurrentUserQuery, useAvatorUploadMutation, useEmailUpdateMutation, useNameUpdateMutation, usePasswordUpdateMutation, useResetPasswordMutation, useForgotPasswordMutation} = userApiSlice