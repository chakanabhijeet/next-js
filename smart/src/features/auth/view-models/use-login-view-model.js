
// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { useMutation } from "@tanstack/react-query";

// import { authService } from "../services/auth.service";
// import { loginSchema } from "../models/login.schema";
// import { useAuthStore } from "../store/auth.store";

// import { ROUTES } from "@/constants/routes";

// export function useLoginViewModel() {
//   const router = useRouter();

//   const setAuth = useAuthStore((state) => state.setAuth);

//   const [serverError, setServerError] = useState("");

//   const form = useForm({
//     resolver: zodResolver(loginSchema),

//     defaultValues: {
//       employee_id: "",
//       password: "",
//     },
//   });

//   const loginMutation = useMutation({
//     mutationFn: authService.login,

//     onSuccess: (response) => {
//       /*
//       |--------------------------------------------------------------------------
//       | Check Token
//       |--------------------------------------------------------------------------
//       */

//       if (!response?.token) {
//         setServerError(
//           "Login succeeded, but authentication token was not returned by the API."
//         );

//         return;
//       }

//       /*
//       |--------------------------------------------------------------------------
//       | Save Authentication in Zustand
//       |--------------------------------------------------------------------------
//       */

//       setAuth({
//         user: response.user,
//         token: response.token,
//       });

//       /*
//       |--------------------------------------------------------------------------
//       | Save Token in Local Storage
//       |--------------------------------------------------------------------------
//       */

//       localStorage.setItem(
//         "token",
//         response.token
//       );

//       /*
//       |--------------------------------------------------------------------------
//       | Save Logged-in User in Local Storage
//       |--------------------------------------------------------------------------
//       |
//       | This allows other pages such as:
//       |
//       | Permissions
//       | Departments
//       | Dashboard
//       |
//       | to know who is currently logged in.
//       |--------------------------------------------------------------------------
//       */

//       if (response.user) {
//         localStorage.setItem(
//           "user",
//           JSON.stringify(response.user)
//         );
//       }

//       /*
//       |--------------------------------------------------------------------------
//       | Go to Dashboard
//       |--------------------------------------------------------------------------
//       */

//       router.replace(ROUTES.DASHBOARD);
//     },

//     onError: (error) => {
//       const message =
//         error?.response?.data?.message ||
//         error?.response?.data?.error ||
//         error?.response?.data?.detail ||
//         "Unable to login. Please check your credentials.";

//       setServerError(message);
//     },
//   });

//   const onSubmit = async (formData) => {
//     setServerError("");

//     await loginMutation.mutateAsync(formData);
//   };

//   return {
//     form,

//     serverError,

//     isLoading: loginMutation.isPending,

//     onSubmit,

//     loginMutation,
//   };
// }
























"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";

import { authService } from "../services/auth.service";
import { loginSchema } from "../models/login.schema";
import { useAuthStore } from "../store/auth.store";

import { ROUTES } from "@/constants/routes";

export function useLoginViewModel() {
  const router = useRouter();

  const setAuth = useAuthStore((state) => state.setAuth);

  const [serverError, setServerError] = useState("");

  const form = useForm({
    resolver: zodResolver(loginSchema),

    defaultValues: {
      employee_id: "",
      password: "",
    },
  });

  const loginMutation = useMutation({
    // Only employee_id + password are sent to the API
    mutationFn: ({ credentials }) => authService.login(credentials),

    onSuccess: (response, variables) => {
      if (!response?.token) {
        setServerError(
          "Login succeeded, but authentication token was not returned by the API."
        );

        return;
      }

      // Zustand (also sets the session cookie and remember flag)
      setAuth({
        user: response.user,
        token: response.token,
        rememberMe: variables.rememberMe,
      });

      // Kept because other parts of the app read these keys
      localStorage.setItem("token", response.token);

      if (response.user) {
        localStorage.setItem("user", JSON.stringify(response.user));
      }

      router.replace(ROUTES.DASHBOARD);
    },

    onError: (error) => {
      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.response?.data?.detail ||
        "Unable to login. Please check your credentials.";

      setServerError(message);
    },
  });

  const onSubmit = async ({ rememberMe, ...credentials }) => {
    setServerError("");

    await loginMutation.mutateAsync({
      credentials,
      rememberMe: !!rememberMe,
    });
  };

  return {
    form,

    serverError,

    isLoading: loginMutation.isPending,

    onSubmit,

    loginMutation,
  };
}