import { useState, useRef, ChangeEvent, KeyboardEvent } from "react";
import Apilist from "../../apiinstance/Apilist";
import axiosInstance from "../../apiinstance/apiUrl";
import { toast } from "react-toastify";
import {
  FiLock,
  FiEye,
  FiEyeOff,
  FiShield,
  FiCheckCircle,
  FiKey,
  FiMail,
} from "react-icons/fi";

type Step = "password" | "otp";

const PasswordChange = () => {
  const [password, setPassword] = useState("");
  const [passwordseen, setPasswordSeen] = useState("password");
  const [confirmpassword, setConfirmPassword] = useState("");
  const [confirmpasswordseen, setConfirmPasswordSeen] = useState("password");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSendingOtp, setIsSendingOtp] = useState(false);

  // OTP state
  const [step, setStep] = useState<Step>("password");
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const passwordseenChange = () => {
    setPasswordSeen(passwordseen === "password" ? "text" : "password");
  };

  const confirmpasswordseenChange = () => {
    setConfirmPasswordSeen(
      confirmpasswordseen === "password" ? "text" : "password"
    );
  };

  const handleOtpChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
    const value = e.target.value;
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    if (value && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace" && otp[index] === "" && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  // Step 1: Validate passwords and request OTP
  const requestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const trimmedPassword = password?.trim();
      const trimmedConfirmPassword = confirmpassword?.trim();

      if (!trimmedPassword || !trimmedConfirmPassword) {
        toast.error("Please enter a new password");
        return;
      }

      if (trimmedPassword.length < 6) {
        toast.error("Password must be at least 6 characters long");
        return;
      }

      if (trimmedPassword !== trimmedConfirmPassword) {
        toast.error("Passwords do not match");
        return;
      }

      setIsSendingOtp(true);

      const response = await axiosInstance.post(Apilist.getemailOTP);

      if (response?.data?.success) {
        toast.success(response?.data?.message || "OTP sent to your email!");
        setStep("otp");
      } else {
        toast.error(response?.data?.message || "Failed to send OTP");
      }
    } catch (error) {
      toast.error("Something went wrong while sending OTP");
    } finally {
      setIsSendingOtp(false);
    }
  };

  // Step 2: Submit password + OTP
  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const otpValue = otp.join("");
      if (otpValue.length < 6) {
        toast.error("Please enter the complete 6-digit OTP");
        return;
      }

      setIsSubmitting(true);
      const payload = {
        password: password.trim(),
        confirmpassword: confirmpassword.trim(),
        otp: otpValue,
      };

      const response = await axiosInstance.post(
        Apilist.adminpasswordchange,
        payload
      );

      if (response.status === 200) {
        toast.success("Password updated successfully");
        // Reset everything
        setPassword("");
        setConfirmPassword("");
        setOtp(["", "", "", "", "", ""]);
        setStep("password");
      } else {
        toast.error(response?.data?.message || "Failed to update password");
      }
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Something went wrong while updating password");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Go back to password step
  const goBackToPassword = () => {
    setStep("password");
    setOtp(["", "", "", "", "", ""]);
  };

  return (
    <div className="w-full bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-8">
      {/* Card Header */}
      <div className="flex items-center gap-3 pb-6 border-b border-slate-100 mb-6">
        <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-200 shrink-0">
          <FiLock size={20} />
        </div>
        <div>
          <h3 className="text-base font-bold text-slate-900">
            Change Administrator Password
          </h3>
          <p className="text-xs text-slate-500">
            Update your account password to maintain security across the store management dashboard.
          </p>
        </div>
      </div>

      {/* Step Indicator */}
      <div className="flex items-center gap-3 mb-6">
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${step === "password"
          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
          : "bg-slate-100 text-slate-500 border border-slate-200"
          }`}>
          <FiKey size={13} />
          <span>1. Set Password</span>
        </div>
        <div className="w-6 h-px bg-slate-300" />
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${step === "otp"
          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
          : "bg-slate-100 text-slate-500 border border-slate-200"
          }`}>
          <FiMail size={13} />
          <span>2. Verify OTP</span>
        </div>
      </div>

      {step === "password" ? (
        /* ===== STEP 1: Password Entry ===== */
        <form onSubmit={requestOtp} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* New Password */}
            <div>
              <label
                htmlFor="new-password"
                className="block text-xs font-semibold text-slate-700 mb-2"
              >
                New Password
              </label>
              <div className="relative">
                <FiKey
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  id="new-password"
                  type={passwordseen}
                  placeholder="Enter new password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-50/50 border border-slate-200 rounded-xl pl-10 pr-11 py-3 text-xs text-slate-800 font-medium placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/10 transition-all"
                />
                <button
                  type="button"
                  onClick={passwordseenChange}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1 cursor-pointer transition-colors"
                  title={passwordseen === "password" ? "Show password" : "Hide password"}
                >
                  {passwordseen === "password" ? (
                    <FiEye size={16} />
                  ) : (
                    <FiEyeOff size={16} />
                  )}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label
                htmlFor="confirm-password"
                className="block text-xs font-semibold text-slate-700 mb-2"
              >
                Confirm New Password
              </label>
              <div className="relative">
                <FiShield
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  id="confirm-password"
                  type={confirmpasswordseen}
                  placeholder="Re-enter new password"
                  value={confirmpassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-slate-50/50 border border-slate-200 rounded-xl pl-10 pr-11 py-3 text-xs text-slate-800 font-medium placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/10 transition-all"
                />
                <button
                  type="button"
                  onClick={confirmpasswordseenChange}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1 cursor-pointer transition-colors"
                  title={confirmpasswordseen === "password" ? "Show password" : "Hide password"}
                >
                  {confirmpasswordseen === "password" ? (
                    <FiEye size={16} />
                  ) : (
                    <FiEyeOff size={16} />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Password Security Tips Box */}
          <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 space-y-2">
            <h4 className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <FiCheckCircle className="text-emerald-600" size={14} />
              <span>Password Requirements & Recommendations</span>
            </h4>
            <ul className="text-[11px] text-slate-500 space-y-1 pl-5 list-disc">
              <li>Minimum length of 6 characters (8+ recommended)</li>
              <li>Combine letters, numbers, and special symbols for maximum security</li>
              <li>Avoid using predictable patterns or birth dates</li>
            </ul>
          </div>

          {/* Request OTP Button */}
          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={isSendingOtp}
              className={`py-3 px-8 rounded-xl text-xs font-semibold flex items-center gap-2 shadow-md transition-all cursor-pointer ${isSendingOtp
                ? "bg-slate-300 text-slate-500 cursor-not-allowed"
                : "bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/20 hover:scale-102"
                }`}
            >
              {isSendingOtp ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Sending OTP...</span>
                </>
              ) : (
                <>
                  <FiMail size={15} />
                  <span>Request OTP to Continue</span>
                </>
              )}
            </button>
          </div>
        </form>
      ) : (
        /* ===== STEP 2: OTP Verification ===== */
        <form onSubmit={changePassword} className="space-y-6">
          {/* Locked Password Display */}
          <div className="bg-slate-50 rounded-xl border border-slate-200 p-4">
            <div className="flex items-center gap-2 mb-2">
              <FiLock size={14} className="text-slate-500" />
              <span className="text-xs font-semibold text-slate-600">Password Set</span>
              <span className="ml-auto text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                ✓ Locked
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Your new password has been set. Enter the OTP sent to your email to confirm the change.
            </p>
          </div>

          {/* OTP Info */}
          <div className="bg-emerald-50 rounded-xl border border-emerald-200 p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <FiMail size={16} className="text-emerald-600" />
              <span className="text-xs font-bold text-emerald-800">Verification Code Sent</span>
            </div>
            <p className="text-[11px] text-emerald-700">
              A 6-digit OTP has been sent to your registered email address. Please enter it below.
            </p>
          </div>

          {/* OTP Input */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-3 text-center">
              Enter 6-Digit Verification Code
            </label>
            <div className="flex gap-2.5 justify-center">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => {
                    otpInputRefs.current[index] = el;
                  }}
                  type="text"
                  maxLength={1}
                  placeholder="0"
                  className="w-11 h-13 border border-slate-300 bg-slate-50 text-slate-900 font-bold rounded-xl text-center text-lg focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 outline-none shadow-xs transition-all"
                  value={digit}
                  onChange={(e) => handleOtpChange(e, index)}
                  onKeyDown={(e) => handleOtpKeyDown(e, index)}
                />
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={goBackToPassword}
                className="text-xs text-slate-500 hover:text-slate-700 font-semibold cursor-pointer transition-colors"
              >
                ← Change Password
              </button>
              <button
                type="button"
                onClick={requestOtp}
                disabled={isSendingOtp}
                className="text-xs text-emerald-600 hover:text-emerald-700 font-bold cursor-pointer transition-colors"
              >
                {isSendingOtp ? "Sending..." : "Resend OTP"}
              </button>
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`py-3 px-8 rounded-xl text-xs font-semibold flex items-center gap-2 shadow-md transition-all cursor-pointer ${isSubmitting
                ? "bg-slate-300 text-slate-500 cursor-not-allowed"
                : "bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/20 hover:scale-102"
                }`}
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Updating Password...</span>
                </>
              ) : (
                <>
                  <FiLock size={15} />
                  <span>Verify & Update Password</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default PasswordChange;
