
// "use client";

// import { useState } from "react";
// import {
//   ArrowRight,
//   CheckCircle2,
//   Eye,
//   EyeOff,
//   LockKeyhole,
//   ShieldCheck,
//   UserRound,
// } from "lucide-react";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";

// import { useLoginViewModel } from "../view-models/use-login-view-model";

// export default function LoginView() {
//   const [showPassword, setShowPassword] = useState(false);
//   const [rememberMe, setRememberMe] = useState(false);

//   const {
//     form,
//     serverError,
//     isLoading,
//     onSubmit,
//   } = useLoginViewModel();

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = form;

//   return (
//     <main
//       data-theme="light"
//       style={{ colorScheme: "light" }}
//       className="login-page relative min-h-screen overflow-hidden bg-[#06194a] font-sans"
//     >
//       {/* Background */}
//       <div className="absolute inset-0 bg-gradient-to-br from-[#06194a] via-[#173da3] to-[#08a4d4]" />

//       <div className="pointer-events-none absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#315dcc] blur-[120px]" />

//       <div className="pointer-events-none absolute -bottom-48 -right-40 h-[600px] w-[600px] rounded-full bg-[#18b9df] blur-[130px]" />

//       <div className="pointer-events-none absolute left-[35%] top-[20%] h-[400px] w-[400px] rounded-full bg-[#3d50d0] blur-[130px]" />

//       <div
//         className="pointer-events-none absolute inset-0"
//         style={{
//           opacity: 0.08,
//           backgroundImage:
//             "linear-gradient(rgba(255,255,255,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.8) 1px, transparent 1px)",
//           backgroundSize: "45px 45px",
//         }}
//       />

//       <div className="pointer-events-none absolute left-[7%] top-[25%] h-3 w-3 rounded-full bg-white shadow-[0_0_20px_rgba(255,255,255,.9)]" />

//       <div className="pointer-events-none absolute right-[9%] top-[18%] h-4 w-4 rounded-full bg-cyan-200 shadow-[0_0_25px_rgba(165,243,252,.95)]" />

//       <div className="pointer-events-none absolute bottom-[18%] left-[25%] h-3 w-3 rounded-full bg-blue-200 shadow-[0_0_20px_rgba(191,219,254,.9)]" />

//       {/* Main Container */}
//       <div className="relative z-10 flex min-h-screen items-center justify-center p-0 sm:p-4 lg:p-6">
//         <div className="relative flex min-h-screen w-full max-w-[1500px] overflow-hidden border border-white/20 shadow-[0_35px_100px_rgba(0,0,0,.3)] sm:min-h-[calc(100vh-32px)] sm:rounded-[30px] lg:min-h-[calc(100vh-48px)]">

//           {/* Desktop Branding */}
//           <div className="absolute left-8 top-7 z-50 hidden items-center gap-3 lg:flex xl:left-12 xl:top-9">
//             <div className="flex h-[80px] w-[80px] shrink-0 items-center justify-center rounded-[18px] border border-blue-100 bg-white p-1.5 shadow-lg xl:h-[86px] xl:w-[86px]">
//               <img
//                 src="/logo.png"
//                 alt="ABHIJEET"
//                 className="h-full w-full rounded-[12px] object-contain"
//               />
//             </div>

//             <div>
//               <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-blue-100">
//                 ABHIJEET
//               </p>

//               <p className="mt-1 text-[18px] font-semibold text-white">
//                 Smart Monitoring
//               </p>

//               <p className="mt-1 text-[12px] font-medium text-blue-100/85">
//                 Smart Monitoring System
//               </p>
//             </div>
//           </div>

//           {/* Desktop Left Content */}
//           <section className="relative hidden w-1/2 lg:block">
//             <div className="relative flex h-full flex-col justify-center px-12 pb-16 pt-36 xl:px-16">
//               <div className="max-w-xl">
//                 <p className="mb-5 text-[13px] font-semibold uppercase tracking-[0.2em] text-cyan-200">
//                   Smart Monitoring System
//                 </p>

//                 <h1 className="text-5xl font-bold leading-[1.08] tracking-[-0.035em] text-white xl:text-[58px]">
//                   Monitor everything

//                   <span className="mt-2 block bg-gradient-to-r from-cyan-200 via-white to-blue-100 bg-clip-text text-transparent">
//                     in one place.
//                   </span>
//                 </h1>

//                 <p className="mt-6 max-w-lg text-[16px] leading-7 text-blue-100/90 xl:text-[17px]">
//                   Access your monitoring workspace, manage
//                   operations, and keep your business activities
//                   connected through one secure platform.
//                 </p>

//                 <div className="mt-10 space-y-6">
//                   <div className="flex items-center gap-4">
//                     <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10">
//                       <CheckCircle2 className="h-5 w-5 text-cyan-200" />
//                     </div>

//                     <div>
//                       <p className="text-[15px] font-semibold text-white">
//                         Smart monitoring
//                       </p>

//                       <p className="mt-1 text-[13px] leading-5 text-blue-100/80">
//                         Keep important activities visible and organized.
//                       </p>
//                     </div>
//                   </div>

//                   <div className="flex items-center gap-4">
//                     <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10">
//                       <ShieldCheck className="h-5 w-5 text-cyan-200" />
//                     </div>

//                     <div>
//                       <p className="text-[15px] font-semibold text-white">
//                         Secure workspace
//                       </p>

//                       <p className="mt-1 text-[13px] leading-5 text-blue-100/80">
//                         Your monitoring environment stays protected.
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <p className="absolute bottom-7 left-12 text-[13px] font-medium text-blue-100/70 xl:left-16">
//                 © {new Date().getFullYear()} Smart Monitoring System
//               </p>
//             </div>
//           </section>

//           {/* Login Section */}
//           <section className="relative flex w-full items-center justify-center px-4 py-8 sm:px-8 lg:w-1/2 lg:px-12 xl:px-20">
//             <div className="w-full max-w-[460px]">

//               {/* Login Card */}
//               <div className="rounded-[26px] border border-blue-100 bg-[#f9fbff] p-5 shadow-[0_30px_80px_rgba(0,0,0,.25)] sm:p-7 lg:p-8">

//                 {/* Form Logo */}
//                 <div className="mb-7 flex items-center gap-3 border-b border-blue-100 pb-6">
//                   <div className="flex h-[64px] w-[64px] shrink-0 items-center justify-center rounded-[16px] border border-blue-100 bg-white p-1.5 shadow-sm sm:h-[68px] sm:w-[68px]">
//                     <img
//                       src="/logo.png"
//                       alt="ABHIJEET"
//                       className="h-full w-full rounded-[11px] object-contain"
//                     />
//                   </div>

//                   <div>
//                     <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-blue-600">
//                       ABHIJEET
//                     </p>

//                     <p className="mt-1 text-[17px] font-bold text-slate-800">
//                       Smart Monitoring
//                     </p>

//                     <p className="mt-1 text-[12px] font-medium text-slate-500">
//                       Smart Monitoring System
//                     </p>
//                   </div>
//                 </div>

//                 {/* Heading */}
//                 <div className="mb-8">
//                   <p className="mb-2 text-[12px] font-bold uppercase tracking-[0.18em] text-blue-600">
//                     Employee Portal
//                   </p>

//                   <h2 className="text-[32px] font-bold leading-tight tracking-[-0.03em] text-slate-900 sm:text-[38px]">
//                     Welcome back
//                   </h2>

//                   <p className="mt-3 text-[15px] leading-6 text-slate-600">
//                     Enter your employee credentials to access
//                     your monitoring workspace.
//                   </p>
//                 </div>

//                 {/* Login Form */}
//                 <form
//                   onSubmit={handleSubmit(onSubmit)}
//                   className="space-y-6"
//                 >
//                   {/* Employee ID */}
//                   <div className="space-y-2.5">
//                     <Label
//                       htmlFor="employee_id"
//                       className="text-[15px] font-semibold text-slate-700"
//                     >
//                       Employee ID
//                     </Label>

//                     <div className="group relative">
//                       <UserRound className="pointer-events-none absolute left-4 top-1/2 z-10 h-5 w-5 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500" />

//                       <Input
//                         id="employee_id"
//                         type="text"
//                         placeholder="Enter your employee ID"
//                         autoComplete="username"
//                         aria-invalid={!!errors.employee_id}
//                         className={`!h-[54px] rounded-xl !border-slate-200 !bg-[#f3f7fd] pl-12 pr-4 text-[15px] font-medium !text-slate-800 shadow-none placeholder:text-[15px] placeholder:!text-slate-400 focus-visible:!bg-white focus-visible:ring-4 focus-visible:ring-blue-100 ${
//                           errors.employee_id
//                             ? "!border-red-400"
//                             : ""
//                         }`}
//                         {...register("employee_id")}
//                       />
//                     </div>

//                     {errors.employee_id && (
//                       <p className="text-[13px] font-medium text-red-500">
//                         {errors.employee_id.message}
//                       </p>
//                     )}
//                   </div>

//                   {/* Password */}
//                   <div className="space-y-2.5">
//                     <Label
//                       htmlFor="password"
//                       className="text-[15px] font-semibold text-slate-700"
//                     >
//                       Password
//                     </Label>

//                     <div className="group relative">
//                       <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 z-10 h-5 w-5 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500" />

//                       <Input
//                         id="password"
//                         type={showPassword ? "text" : "password"}
//                         placeholder="Enter your password"
//                         autoComplete="current-password"
//                         aria-invalid={!!errors.password}
//                         className={`!h-[54px] rounded-xl !border-slate-200 !bg-[#f3f7fd] pl-12 pr-12 text-[15px] font-medium !text-slate-800 shadow-none placeholder:text-[15px] placeholder:!text-slate-400 focus-visible:!bg-white focus-visible:ring-4 focus-visible:ring-blue-100 ${
//                           errors.password
//                             ? "!border-red-400"
//                             : ""
//                         }`}
//                         {...register("password")}
//                       />

//                       <button
//                         type="button"
//                         onClick={() =>
//                           setShowPassword((previous) => !previous)
//                         }
//                         className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-blue-50 hover:text-blue-600"
//                         aria-label={
//                           showPassword
//                             ? "Hide password"
//                             : "Show password"
//                         }
//                       >
//                         {showPassword ? (
//                           <EyeOff className="h-5 w-5" />
//                         ) : (
//                           <Eye className="h-5 w-5" />
//                         )}
//                       </button>
//                     </div>

//                     {errors.password && (
//                       <p className="text-[13px] font-medium text-red-500">
//                         {errors.password.message}
//                       </p>
//                     )}
//                   </div>

//                   {/* Options */}
//                   <div className="flex items-center justify-between gap-3">
//                     <label className="flex cursor-pointer items-center gap-2.5">
//                       <input
//                         type="checkbox"
//                         checked={rememberMe}
//                         onChange={(event) =>
//                           setRememberMe(event.target.checked)
//                         }
//                         className="h-4 w-4 cursor-pointer accent-blue-600"
//                       />

//                       <span className="text-[14px] font-medium text-slate-600">
//                         Remember me
//                       </span>
//                     </label>

//                     <button
//                       type="button"
//                       className="text-[14px] font-semibold text-blue-600 hover:text-blue-700"
//                     >
//                       Forgot password?
//                     </button>
//                   </div>

//                   {/* API Error */}
//                   {serverError && (
//                     <div
//                       role="alert"
//                       className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-[14px] leading-5 text-red-600"
//                     >
//                       {serverError}
//                     </div>
//                   )}

//                   {/* Submit */}
//                   <Button
//                     type="submit"
//                     disabled={isLoading}
//                     className="h-[54px] w-full rounded-xl bg-gradient-to-r from-[#2563eb] via-[#2878f0] to-[#0891d1] text-[15px] font-semibold text-white shadow-[0_10px_25px_rgba(37,99,235,.28)] hover:from-[#1d4ed8] hover:via-[#2563eb] hover:to-[#0284c7]"
//                   >
//                     {isLoading ? (
//                       <span className="flex items-center gap-2">
//                         <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
//                         Signing in...
//                       </span>
//                     ) : (
//                       <span className="flex items-center gap-2">
//                         Sign in to workspace
//                         <ArrowRight className="h-5 w-5" />
//                       </span>
//                     )}
//                   </Button>
//                 </form>

//                 {/* Security */}
//                 <div className="mt-6 flex items-center justify-center gap-2 border-t border-blue-100 pt-5 text-[13px] font-medium text-slate-500">
//                   <ShieldCheck className="h-4 w-4 shrink-0 text-blue-500" />

//                   <span>
//                     Secure Smart Monitoring System
//                   </span>
//                 </div>
//               </div>

//               {/* Mobile Footer */}
//               <p className="mt-5 text-center text-[12px] font-medium text-blue-100/75 lg:hidden">
//                 © {new Date().getFullYear()} Smart Monitoring System
//               </p>
//             </div>
//           </section>
//         </div>
//       </div>
//     </main>
//   );
// }










// "use client";

// import { useRef, useState } from "react";
// import { Slide, toast } from "react-toastify";
// import {
//   ArrowRight,
//   CheckCircle2,
//   Eye,
//   EyeOff,
//   LockKeyhole,
//   ShieldCheck,
//   UserRound,
// } from "lucide-react";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";

// import { useAuthStore } from "@/features/auth/store/auth.store";
// import { useLoginViewModel } from "../view-models/use-login-view-model";

// /* ============================================================
//    LOGIN SUCCESS TOAST (react-toastify)
//    - Small card at the top of the screen, in the website blue theme.
//    - The <AppToaster /> lives in the root layout, so the toast
//      stays on screen while the app moves to the next page.
//    - The tick animation is defined in src/components/common/app-toaster.jsx
//    ============================================================ */

// // How long the toast stays
// const LOGIN_TOAST_MS = 2000;

// function LoginToastContent({ name }) {
//   return (
//     <div className="flex items-center gap-3 px-3.5 py-3">
//       <div className="lt-badge flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#2563eb] to-[#0891d1] shadow-sm shadow-blue-500/30">
//         <svg
//           viewBox="0 0 24 24"
//           className="h-[18px] w-[18px]"
//           fill="none"
//           stroke="#fff"
//           strokeWidth="3"
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           aria-hidden="true"
//         >
//           <path className="lt-check" d="M5 12.5l4.5 4.5L19 7.5" />
//         </svg>
//       </div>

//       <div className="min-w-0 flex-1">
//         <p className="text-[14px] font-bold leading-tight text-slate-900">
//           Login successful
//         </p>

//         <p className="mt-0.5 truncate text-[12px] font-medium text-slate-500">
//           {name ? `Welcome back, ${name}` : "Welcome back"}
//         </p>
//       </div>
//     </div>
//   );
// }

// function showLoginToast(user) {
//   const name =
//     user?.username || user?.name || user?.full_name || user?.fullName;

//   toast(<LoginToastContent name={name} />, {
//     toastId: "login-success", // never shows twice at the same time
//     position: "top-center",
//     autoClose: LOGIN_TOAST_MS,
//     closeOnClick: true,
//     pauseOnHover: false,
//     pauseOnFocusLoss: false,
//     draggable: false,
//     closeButton: false,
//     transition: Slide,
//     theme: "light",
//     icon: false,
//     style: {
//       background: "#ffffff",
//       padding: 0,
//       minHeight: 0,
//       borderRadius: "12px",
//       border: "1px solid #dbeafe",
//       borderLeft: "4px solid #2563eb",
//       boxShadow: "0 10px 30px rgba(6,25,74,.18)",
//     },
//     bodyStyle: { padding: 0, margin: 0 },
//     progressStyle: {
//       height: "3px",
//       background: "linear-gradient(90deg, #2563eb, #08a4d4)",
//     },
//   });
// }

// export default function LoginView() {
//   const [showPassword, setShowPassword] = useState(false);
//   const [rememberMe, setRememberMe] = useState(false);
//   const stopWatching = useRef(null);

//   const {
//     form,
//     serverError,
//     isLoading,
//     onSubmit,
//   } = useLoginViewModel();

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = form;

//   // Run the normal login, then show the toast as soon as the token is saved.
//   // (Watching the store keeps working even after this page has closed.)
//   const handleLogin = (values) => {
//     stopWatching.current?.();

//     let timer;
//     const unsubscribe = useAuthStore.subscribe((state) => {
//       if (!state.token) return;

//       unsubscribe();
//       clearTimeout(timer);
//       showLoginToast(state.user);
//     });

//     // Give up watching if the login does not finish (wrong password etc.)
//     timer = setTimeout(unsubscribe, 15000);
//     stopWatching.current = () => {
//       unsubscribe();
//       clearTimeout(timer);
//     };

//     // return onSubmit(values);
//     return onSubmit({ ...values, rememberMe });
//   };

//   return (
//     <main
//       data-theme="light"
//       style={{ colorScheme: "light" }}
//       className="login-page relative min-h-screen overflow-hidden bg-[#06194a] font-sans"
//     >
//       {/* Background */}
//       <div className="absolute inset-0 bg-gradient-to-br from-[#06194a] via-[#173da3] to-[#08a4d4]" />

//       <div className="pointer-events-none absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#315dcc] blur-[120px]" />

//       <div className="pointer-events-none absolute -bottom-48 -right-40 h-[600px] w-[600px] rounded-full bg-[#18b9df] blur-[130px]" />

//       <div className="pointer-events-none absolute left-[35%] top-[20%] h-[400px] w-[400px] rounded-full bg-[#3d50d0] blur-[130px]" />

//       <div
//         className="pointer-events-none absolute inset-0"
//         style={{
//           opacity: 0.08,
//           backgroundImage:
//             "linear-gradient(rgba(255,255,255,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.8) 1px, transparent 1px)",
//           backgroundSize: "45px 45px",
//         }}
//       />

//       <div className="pointer-events-none absolute left-[7%] top-[25%] h-3 w-3 rounded-full bg-white shadow-[0_0_20px_rgba(255,255,255,.9)]" />

//       <div className="pointer-events-none absolute right-[9%] top-[18%] h-4 w-4 rounded-full bg-cyan-200 shadow-[0_0_25px_rgba(165,243,252,.95)]" />

//       <div className="pointer-events-none absolute bottom-[18%] left-[25%] h-3 w-3 rounded-full bg-blue-200 shadow-[0_0_20px_rgba(191,219,254,.9)]" />

//       {/* Main Container */}
//       <div className="relative z-10 flex min-h-screen items-center justify-center p-0 sm:p-4 lg:p-6">
//         <div className="relative flex min-h-screen w-full max-w-[1500px] overflow-hidden border border-white/20 shadow-[0_35px_100px_rgba(0,0,0,.3)] sm:min-h-[calc(100vh-32px)] sm:rounded-[30px] lg:min-h-[calc(100vh-48px)]">

//           {/* Desktop Branding */}
//           <div className="absolute left-8 top-7 z-50 hidden items-center gap-3 lg:flex xl:left-12 xl:top-9">
//             <div className="flex h-[80px] w-[80px] shrink-0 items-center justify-center rounded-[18px] border border-blue-100 bg-white p-1.5 shadow-lg xl:h-[86px] xl:w-[86px]">
//               <img
//                 src="/logo.png"
//                 alt="ABHIJEET"
//                 className="h-full w-full rounded-[12px] object-contain"
//               />
//             </div>

//             <div>
//               <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-blue-100">
//                 ABHIJEET
//               </p>

//               <p className="mt-1 text-[18px] font-semibold text-white">
//                 Smart Monitoring
//               </p>

//               <p className="mt-1 text-[12px] font-medium text-blue-100/85">
//                 Smart Monitoring System
//               </p>
//             </div>
//           </div>

//           {/* Desktop Left Content */}
//           <section className="relative hidden w-1/2 lg:block">
//             <div className="relative flex h-full flex-col justify-center px-12 pb-16 pt-36 xl:px-16">
//               <div className="max-w-xl">
//                 <p className="mb-5 text-[13px] font-semibold uppercase tracking-[0.2em] text-cyan-200">
//                   Smart Monitoring System
//                 </p>

//                 <h1 className="text-5xl font-bold leading-[1.08] tracking-[-0.035em] text-white xl:text-[58px]">
//                   Monitor everything

//                   <span className="mt-2 block bg-gradient-to-r from-cyan-200 via-white to-blue-100 bg-clip-text text-transparent">
//                     in one place.
//                   </span>
//                 </h1>

//                 <p className="mt-6 max-w-lg text-[16px] leading-7 text-blue-100/90 xl:text-[17px]">
//                   Access your monitoring workspace, manage
//                   operations, and keep your business activities
//                   connected through one secure platform.
//                 </p>

//                 <div className="mt-10 space-y-6">
//                   <div className="flex items-center gap-4">
//                     <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10">
//                       <CheckCircle2 className="h-5 w-5 text-cyan-200" />
//                     </div>

//                     <div>
//                       <p className="text-[15px] font-semibold text-white">
//                         Smart monitoring
//                       </p>

//                       <p className="mt-1 text-[13px] leading-5 text-blue-100/80">
//                         Keep important activities visible and organized.
//                       </p>
//                     </div>
//                   </div>

//                   <div className="flex items-center gap-4">
//                     <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10">
//                       <ShieldCheck className="h-5 w-5 text-cyan-200" />
//                     </div>

//                     <div>
//                       <p className="text-[15px] font-semibold text-white">
//                         Secure workspace
//                       </p>

//                       <p className="mt-1 text-[13px] leading-5 text-blue-100/80">
//                         Your monitoring environment stays protected.
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <p className="absolute bottom-7 left-12 text-[13px] font-medium text-blue-100/70 xl:left-16">
//                 © {new Date().getFullYear()} Smart Monitoring System
//               </p>
//             </div>
//           </section>

//           {/* Login Section */}
//           <section className="relative flex w-full items-center justify-center px-4 py-8 sm:px-8 lg:w-1/2 lg:px-12 xl:px-20">
//             <div className="w-full max-w-[460px]">

//               {/* Login Card */}
//               <div className="rounded-[26px] border border-blue-100 bg-[#f9fbff] p-5 shadow-[0_30px_80px_rgba(0,0,0,.25)] sm:p-7 lg:p-8">

//                 {/* Form Logo */}
//                 <div className="mb-7 flex items-center gap-3 border-b border-blue-100 pb-6">
//                   <div className="flex h-[64px] w-[64px] shrink-0 items-center justify-center rounded-[16px] border border-blue-100 bg-white p-1.5 shadow-sm sm:h-[68px] sm:w-[68px]">
//                     <img
//                       src="/logo.png"
//                       alt="ABHIJEET"
//                       className="h-full w-full rounded-[11px] object-contain"
//                     />
//                   </div>

//                   <div>
//                     <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-blue-600">
//                       ABHIJEET
//                     </p>

//                     <p className="mt-1 text-[17px] font-bold text-slate-800">
//                       Smart Monitoring
//                     </p>

//                     <p className="mt-1 text-[12px] font-medium text-slate-500">
//                       Smart Monitoring System
//                     </p>
//                   </div>
//                 </div>

//                 {/* Heading */}
//                 <div className="mb-8">
//                   <p className="mb-2 text-[12px] font-bold uppercase tracking-[0.18em] text-blue-600">
//                     Employee Portal
//                   </p>

//                   <h2 className="text-[32px] font-bold leading-tight tracking-[-0.03em] text-slate-900 sm:text-[38px]">
//                     Welcome back
//                   </h2>

//                   <p className="mt-3 text-[15px] leading-6 text-slate-600">
//                     Enter your employee credentials to access
//                     your monitoring workspace.
//                   </p>
//                 </div>

//                 {/* Login Form */}
//                 <form
//                   onSubmit={handleSubmit(handleLogin)}
//                   className="space-y-6"
//                 >
//                   {/* Employee ID */}
//                   <div className="space-y-2.5">
//                     <Label
//                       htmlFor="employee_id"
//                       className="text-[15px] font-semibold text-slate-700"
//                     >
//                       Employee ID
//                     </Label>

//                     <div className="group relative">
//                       <UserRound className="pointer-events-none absolute left-4 top-1/2 z-10 h-5 w-5 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500" />

//                       <Input
//                         id="employee_id"
//                         type="text"
//                         placeholder="Enter your employee ID"
//                         autoComplete="username"
//                         aria-invalid={!!errors.employee_id}
//                         className={`!h-[54px] rounded-xl !border-slate-200 !bg-[#f3f7fd] pl-12 pr-4 text-[15px] font-medium !text-slate-800 shadow-none placeholder:text-[15px] placeholder:!text-slate-400 focus-visible:!bg-white focus-visible:ring-4 focus-visible:ring-blue-100 ${
//                           errors.employee_id
//                             ? "!border-red-400"
//                             : ""
//                         }`}
//                         {...register("employee_id")}
//                       />
//                     </div>

//                     {errors.employee_id && (
//                       <p className="text-[13px] font-medium text-red-500">
//                         {errors.employee_id.message}
//                       </p>
//                     )}
//                   </div>

//                   {/* Password */}
//                   <div className="space-y-2.5">
//                     <Label
//                       htmlFor="password"
//                       className="text-[15px] font-semibold text-slate-700"
//                     >
//                       Password
//                     </Label>

//                     <div className="group relative">
//                       <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 z-10 h-5 w-5 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500" />

//                       <Input
//                         id="password"
//                         type={showPassword ? "text" : "password"}
//                         placeholder="Enter your password"
//                         autoComplete="current-password"
//                         aria-invalid={!!errors.password}
//                         className={`!h-[54px] rounded-xl !border-slate-200 !bg-[#f3f7fd] pl-12 pr-12 text-[15px] font-medium !text-slate-800 shadow-none placeholder:text-[15px] placeholder:!text-slate-400 focus-visible:!bg-white focus-visible:ring-4 focus-visible:ring-blue-100 ${
//                           errors.password
//                             ? "!border-red-400"
//                             : ""
//                         }`}
//                         {...register("password")}
//                       />

//                       <button
//                         type="button"
//                         onClick={() =>
//                           setShowPassword((previous) => !previous)
//                         }
//                         className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-blue-50 hover:text-blue-600"
//                         aria-label={
//                           showPassword
//                             ? "Hide password"
//                             : "Show password"
//                         }
//                       >
//                         {showPassword ? (
//                           <EyeOff className="h-5 w-5" />
//                         ) : (
//                           <Eye className="h-5 w-5" />
//                         )}
//                       </button>
//                     </div>

//                     {errors.password && (
//                       <p className="text-[13px] font-medium text-red-500">
//                         {errors.password.message}
//                       </p>
//                     )}
//                   </div>

//                   {/* Options */}
//                   <div className="flex items-center justify-between gap-3">
//                     <label className="flex cursor-pointer items-center gap-2.5">
//                       <input
//                         type="checkbox"
//                         checked={rememberMe}
//                         onChange={(event) =>
//                           setRememberMe(event.target.checked)
//                         }
//                         className="h-4 w-4 cursor-pointer accent-blue-600"
//                       />

//                       <span className="text-[14px] font-medium text-slate-600">
//                         Remember me
//                       </span>
//                     </label>

//                     <button
//                       type="button"
//                       className="text-[14px] font-semibold text-blue-600 hover:text-blue-700"
//                     >
//                       Forgot password?
//                     </button>
//                   </div>

//                   {/* API Error */}
//                   {serverError && (
//                     <div
//                       role="alert"
//                       className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-[14px] leading-5 text-red-600"
//                     >
//                       {serverError}
//                     </div>
//                   )}

//                   {/* Submit */}
//                   <Button
//                     type="submit"
//                     disabled={isLoading}
//                     className="h-[54px] w-full rounded-xl bg-gradient-to-r from-[#2563eb] via-[#2878f0] to-[#0891d1] text-[15px] font-semibold text-white shadow-[0_10px_25px_rgba(37,99,235,.28)] hover:from-[#1d4ed8] hover:via-[#2563eb] hover:to-[#0284c7]"
//                   >
//                     {isLoading ? (
//                       <span className="flex items-center gap-2">
//                         <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
//                         Signing in...
//                       </span>
//                     ) : (
//                       <span className="flex items-center gap-2">
//                         Sign in to workspace
//                         <ArrowRight className="h-5 w-5" />
//                       </span>
//                     )}
//                   </Button>
//                 </form>

//                 {/* Security */}
//                 <div className="mt-6 flex items-center justify-center gap-2 border-t border-blue-100 pt-5 text-[13px] font-medium text-slate-500">
//                   <ShieldCheck className="h-4 w-4 shrink-0 text-blue-500" />

//                   <span>
//                     Secure Smart Monitoring System
//                   </span>
//                 </div>
//               </div>

//               {/* Mobile Footer */}
//               <p className="mt-5 text-center text-[12px] font-medium text-blue-100/75 lg:hidden">
//                 © {new Date().getFullYear()} Smart Monitoring System
//               </p>
//             </div>
//           </section>
//         </div>
//       </div>
//     </main>
//   );
// }




























"use client";

import { useRef, useState } from "react";
import { Slide, toast } from "react-toastify";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  LockKeyhole,
  ShieldCheck,
  UserRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { useAuthStore } from "@/features/auth/store/auth.store";
import { useLoginViewModel } from "../view-models/use-login-view-model";

/* ============================================================
   LOGIN SUCCESS TOAST (react-toastify)
   - Small card at the top of the screen, in the website blue theme.
   - The <AppToaster /> lives in the root layout, so the toast
     stays on screen while the app moves to the next page.
   - The tick animation is defined in src/components/common/app-toaster.jsx
   ============================================================ */

// How long the toast stays
const LOGIN_TOAST_MS = 2000;

function LoginToastContent({ name }) {
  return (
    <div className="flex items-center gap-3 px-3.5 py-3">
      <div className="lt-badge flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#2563eb] to-[#0891d1] shadow-sm shadow-blue-500/30">
        <svg
          viewBox="0 0 24 24"
          className="h-[18px] w-[18px]"
          fill="none"
          stroke="#fff"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path className="lt-check" d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-[14px] font-bold leading-tight text-slate-900">
          Login successful
        </p>

        <p className="mt-0.5 truncate text-[12px] font-medium text-slate-500">
          {name ? `Welcome back, ${name}` : "Welcome back"}
        </p>
      </div>
    </div>
  );
}

function showLoginToast(user) {
  const rawName =
    user?.username || user?.name || user?.full_name || user?.fullName;
  const name = rawName ? rawName.trim().split(/\s+/).map((w) => (w ? w.charAt(0).toUpperCase() + w.slice(1) : "")).join(" ") : "";

  toast(<LoginToastContent name={name} />, {
    toastId: "login-success", // never shows twice at the same time
    position: "top-center",
    autoClose: LOGIN_TOAST_MS,
    closeOnClick: true,
    pauseOnHover: false,
    pauseOnFocusLoss: false,
    draggable: false,
    closeButton: false,
    transition: Slide,
    theme: "light",
    icon: false,
    style: {
      background: "#ffffff",
      padding: 0,
      minHeight: 0,
      borderRadius: "12px",
      border: "1px solid #dbeafe",
      borderLeft: "4px solid #2563eb",
      boxShadow: "0 10px 30px rgba(6,25,74,.18)",
    },
    bodyStyle: { padding: 0, margin: 0 },
    progressStyle: {
      height: "3px",
      background: "linear-gradient(90deg, #2563eb, #08a4d4)",
    },
  });
}

export default function LoginView() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const stopWatching = useRef(null);

  const {
    form,
    serverError,
    isLoading,
    onSubmit,
  } = useLoginViewModel();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = form;

  // Run the normal login, then show the toast as soon as the token is saved.
  // (Watching the store keeps working even after this page has closed.)
  const handleLogin = (values) => {
    stopWatching.current?.();

    let timer;
    const unsubscribe = useAuthStore.subscribe((state) => {
      if (!state.token) return;

      unsubscribe();
      clearTimeout(timer);
      showLoginToast(state.user);
    });

    // Give up watching if the login does not finish (wrong password etc.)
    timer = setTimeout(unsubscribe, 15000);
    stopWatching.current = () => {
      unsubscribe();
      clearTimeout(timer);
    };

    // return onSubmit(values);
    return onSubmit({ ...values, rememberMe });
  };

  return (
    <main
      data-theme="light"
      style={{ colorScheme: "light" }}
      className="login-page relative min-h-screen overflow-hidden bg-[#06194a] font-sans"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#06194a] via-[#173da3] to-[#08a4d4]" />

      <div className="pointer-events-none absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#315dcc] blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-48 -right-40 h-[600px] w-[600px] rounded-full bg-[#18b9df] blur-[130px]" />

      <div className="pointer-events-none absolute left-[35%] top-[20%] h-[400px] w-[400px] rounded-full bg-[#3d50d0] blur-[130px]" />

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          opacity: 0.08,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.8) 1px, transparent 1px)",
          backgroundSize: "45px 45px",
        }}
      />

      <div className="pointer-events-none absolute left-[7%] top-[25%] h-3 w-3 rounded-full bg-white shadow-[0_0_20px_rgba(255,255,255,.9)]" />

      <div className="pointer-events-none absolute right-[9%] top-[18%] h-4 w-4 rounded-full bg-cyan-200 shadow-[0_0_25px_rgba(165,243,252,.95)]" />

      <div className="pointer-events-none absolute bottom-[18%] left-[25%] h-3 w-3 rounded-full bg-blue-200 shadow-[0_0_20px_rgba(191,219,254,.9)]" />

      {/* Main Container */}
      <div className="relative z-10 flex min-h-screen items-center justify-center p-0 sm:p-4 lg:p-6">
        <div className="relative flex min-h-screen w-full max-w-[1500px] overflow-hidden border border-white/20 shadow-[0_35px_100px_rgba(0,0,0,.3)] sm:min-h-[calc(100vh-32px)] sm:rounded-[30px] lg:min-h-[calc(100vh-48px)]">

          {/* Desktop Branding */}
          <div className="absolute left-8 top-7 z-50 hidden items-center gap-3 lg:flex xl:left-12 xl:top-9">
            <div className="flex h-[80px] w-[80px] shrink-0 items-center justify-center rounded-[18px] border border-blue-100 bg-white p-1.5 shadow-lg xl:h-[86px] xl:w-[86px]">
              <img
                src="/logo.png"
                alt="ABHIJEET"
                className="h-full w-full rounded-[12px] object-contain"
              />
            </div>

            <div>
              <p className="text-[13px] font-bold uppercase tracking-[0.2em] text-blue-100">
                ABHIJEET
              </p>

              <p className="mt-1 text-[18px] font-semibold text-white">
                Smart Monitoring
              </p>

              <p className="mt-1 text-[12px] font-medium text-blue-100/85">
                Smart Monitoring System
              </p>
            </div>
          </div>

          {/* Desktop Left Content */}
          <section className="relative hidden w-1/2 lg:block">
            <div className="relative flex h-full flex-col justify-center px-12 pb-16 pt-36 xl:px-16">
              <div className="max-w-xl">
                <p className="mb-5 text-[13px] font-semibold uppercase tracking-[0.2em] text-cyan-200">
                  Smart Monitoring System
                </p>

                <h1 className="text-5xl font-bold leading-[1.08] tracking-[-0.035em] text-white xl:text-[58px]">
                  Monitor everything

                  <span className="mt-2 block bg-gradient-to-r from-cyan-200 via-white to-blue-100 bg-clip-text text-transparent">
                    in one place.
                  </span>
                </h1>

                <p className="mt-6 max-w-lg text-[16px] leading-7 text-blue-100/90 xl:text-[17px]">
                  Access your monitoring workspace, manage
                  operations, and keep your business activities
                  connected through one secure platform.
                </p>

                <div className="mt-10 space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10">
                      <CheckCircle2 className="h-5 w-5 text-cyan-200" />
                    </div>

                    <div>
                      <p className="text-[15px] font-semibold text-white">
                        Smart monitoring
                      </p>

                      <p className="mt-1 text-[13px] leading-5 text-blue-100/80">
                        Keep important activities visible and organized.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10">
                      <ShieldCheck className="h-5 w-5 text-cyan-200" />
                    </div>

                    <div>
                      <p className="text-[15px] font-semibold text-white">
                        Secure workspace
                      </p>

                      <p className="mt-1 text-[13px] leading-5 text-blue-100/80">
                        Your monitoring environment stays protected.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <p className="absolute bottom-7 left-12 text-[13px] font-medium text-blue-100/70 xl:left-16">
                © {new Date().getFullYear()} Smart Monitoring System
              </p>
            </div>
          </section>

          {/* Login Section */}
          <section className="relative flex w-full items-center justify-center px-4 py-8 sm:px-8 lg:w-1/2 lg:px-12 xl:px-20">
            <div className="w-full max-w-[460px]">

              {/* Login Card */}
              <div className="rounded-[26px] border border-blue-100 bg-[#f9fbff] p-5 shadow-[0_30px_80px_rgba(0,0,0,.25)] sm:p-7 lg:p-8">

                {/* Form Logo */}
                <div className="mb-7 flex items-center gap-3 border-b border-blue-100 pb-6">
                  <div className="flex h-[64px] w-[64px] shrink-0 items-center justify-center rounded-[16px] border border-blue-100 bg-white p-1.5 shadow-sm sm:h-[68px] sm:w-[68px]">
                    <img
                      src="/logo.png"
                      alt="ABHIJEET"
                      className="h-full w-full rounded-[11px] object-contain"
                    />
                  </div>

                  <div>
                    <p className="text-[14px] font-bold uppercase tracking-[0.2em] text-blue-600 sm:text-[15px]">
                      ABHIJEET
                    </p>

                    <p className="mt-1 text-[17px] font-bold text-slate-800">
                      Smart Monitoring
                    </p>

                    <p className="mt-1 text-[12px] font-medium text-slate-500">
                      Smart Monitoring System
                    </p>
                  </div>
                </div>

                {/* Heading */}
                <div className="mb-8">
                  <p className="mb-2 text-[12px] font-bold uppercase tracking-[0.18em] text-blue-600">
                    Employee Portal
                  </p>

                  <h2 className="text-[32px] font-bold leading-tight tracking-[-0.03em] text-slate-900 sm:text-[38px]">
                    Welcome back
                  </h2>

                  <p className="mt-3 text-[15px] leading-6 text-slate-600">
                    Enter your employee credentials to access
                    your monitoring workspace.
                  </p>
                </div>

                {/* Login Form */}
                <form
                  onSubmit={handleSubmit(handleLogin)}
                  className="space-y-6"
                >
                  {/* Employee ID */}
                  <div className="space-y-2.5">
                    <Label
                      htmlFor="employee_id"
                      className="text-[15px] font-semibold text-slate-700"
                    >
                      User ID
                    </Label>

                    <div className="group relative">
                      <UserRound className="pointer-events-none absolute left-4 top-1/2 z-10 h-5 w-5 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500" />

                      <Input
                        id="employee_id"
                        type="text"
                        placeholder="Enter your user ID"
                        autoComplete="username"
                        aria-invalid={!!errors.employee_id}
                        className={`!h-[54px] rounded-xl !border-slate-200 !bg-[#f3f7fd] pl-12 pr-4 text-[15px] font-medium !text-slate-800 shadow-none placeholder:text-[15px] placeholder:!text-slate-400 focus-visible:!bg-white focus-visible:ring-4 focus-visible:ring-blue-100 ${
                          errors.employee_id
                            ? "!border-red-400"
                            : ""
                        }`}
                        {...register("employee_id")}
                      />
                    </div>

                    {errors.employee_id && (
                      <p className="text-[13px] font-medium text-red-500">
                        {errors.employee_id.message}
                      </p>
                    )}
                  </div>

                  {/* Password */}
                  <div className="space-y-2.5">
                    <Label
                      htmlFor="password"
                      className="text-[15px] font-semibold text-slate-700"
                    >
                      Password
                    </Label>

                    <div className="group relative">
                      <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 z-10 h-5 w-5 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500" />

                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        aria-invalid={!!errors.password}
                        className={`!h-[54px] rounded-xl !border-slate-200 !bg-[#f3f7fd] pl-12 pr-12 text-[15px] font-medium !text-slate-800 shadow-none placeholder:text-[15px] placeholder:!text-slate-400 focus-visible:!bg-white focus-visible:ring-4 focus-visible:ring-blue-100 ${
                          errors.password
                            ? "!border-red-400"
                            : ""
                        }`}
                        {...register("password")}
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowPassword((previous) => !previous)
                        }
                        className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-blue-50 hover:text-blue-600"
                        aria-label={
                          showPassword
                            ? "Hide password"
                            : "Show password"
                        }
                      >
                        {showPassword ? (
                          <EyeOff className="h-5 w-5" />
                        ) : (
                          <Eye className="h-5 w-5" />
                        )}
                      </button>
                    </div>

                    {errors.password && (
                      <p className="text-[13px] font-medium text-red-500">
                        {errors.password.message}
                      </p>
                    )}
                  </div>

                  {/* Options */}
                  <div className="flex items-center justify-between gap-3">
                    <label className="flex cursor-pointer items-center gap-2.5">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(event) =>
                          setRememberMe(event.target.checked)
                        }
                        className="h-4 w-4 cursor-pointer accent-blue-600"
                      />

                      <span className="text-[14px] font-medium text-slate-600">
                        Remember me
                      </span>
                    </label>

                    <button
                      type="button"
                      className="text-[14px] font-semibold text-blue-600 hover:text-blue-700"
                    >
                      Forgot password?
                    </button>
                  </div>

                  {/* API Error */}
                  {serverError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-[14px] leading-5 text-red-600"
                    >
                      {serverError}
                    </div>
                  )}

                  {/* Submit */}
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="h-[54px] w-full rounded-xl bg-gradient-to-r from-[#2563eb] via-[#2878f0] to-[#0891d1] text-[15px] font-semibold text-white shadow-[0_10px_25px_rgba(37,99,235,.28)] hover:from-[#1d4ed8] hover:via-[#2563eb] hover:to-[#0284c7]"
                  >
                    {isLoading ? (
                      <span className="flex items-center gap-2">
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                        Signing in...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        Sign in to workspace
                        <ArrowRight className="h-5 w-5" />
                      </span>
                    )}
                  </Button>
                </form>

                {/* Security */}
                <div className="mt-6 flex items-center justify-center gap-2 border-t border-blue-100 pt-5 text-[13px] font-medium text-slate-500">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-blue-500" />

                  <span>
                    Secure Smart Monitoring System
                  </span>
                </div>
              </div>

              {/* Mobile Footer */}
              <p className="mt-5 text-center text-[12px] font-medium text-blue-100/75 lg:hidden">
                © {new Date().getFullYear()} Smart Monitoring System
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}