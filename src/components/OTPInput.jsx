import React, { useRef, useState } from "react";

function OTPInput() {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const inputRef = useRef([]);
  const handleChange = (index, value) => {
    // if (isNaN(value)) return; // শুধু number নেবে

    // const newOtp = [...otp];
    // newOtp[index] = value;
    // setOtp(newOtp); // State → value রাখো
    if (isNaN(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 3) {
      inputRef.current[index + 1].focus();
    }
  };
  // const handleBackspace = (index, e) => {
  //   if (e.key === "Backspace" && !otp[index] && index > 0) {
  //     inputRef.current[index - 1].focus();
  //   }
  // };
  const handleBackspace = (index, e) => {
    if (e.key === "Backspace" && otp[index] && index > 0) {
      inputRef.current[index - 1].focus();
    }
  };
  return (
    <div className="flex gap-2">
      {otp.map((digit, index) => (
        <input
          type="text"
          key={index}
          value={digit}
          maxLength={1}
          onChange={(e) => handleChange(index, e.target.value)}
          ref={(el) => (inputRef.current[index] = el)}
          // style={{
          //   width: "50px",
          //   height: "50px",
          //   textAlign: "center",
          //   fontSize: "24px",
          // }}
          onKeyDown={(e) => handleBackspace(index, e)}
          className="w-[50px] h-[50px] text-center text-xl border rounded"
        />
      ))}
      <p>your otp:{otp.join("")}</p>
    </div>
  );
}

export default OTPInput;
