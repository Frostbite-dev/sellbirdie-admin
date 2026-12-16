import { Button } from "../../components/ui/button";
import logo1 from "../../assets/Logo-wordmark.png";
import { useState } from "react";
import { OTPInput } from "input-otp";
import { useNavigate } from "react-router-dom";
export default function Verify() {
  const navigate = useNavigate();
  const [code, setCode] = useState("");

  const handleVerify = () => {
    if (code.length !== 6) return;

    localStorage.setItem("devAuth", "true");

    navigate("/overview");
  };

  return (
    <div className="w-110 h-101 bg-white rounded-xl border-navy p-8 gap-4">
      <img src={logo1} alt="logo" className="w-41 h-10" />

      <div className="pt-6 gap-3 flex flex-col">
        {" "}
        <h2 className="font-semibold pry text-2xl leading-7 w-93">
          Enter your 6-digit code
        </h2>
        <p className="muted font-normal leading-6 regular">
          From your authenticator app.
        </p>
        <div className="w-93 h-20 gap-2 flex flex-col">
          <OTPInput
            inputMode="numeric"
            maxLength={6}
            value={code}
            onChange={setCode}
            pattern={/^[0-9]*$/}
            placeholder="000000"
            autoComplete="one-time-code"
            className="h-13 w-full outline-0 rounded-xl border-navy px-4 bg-white pry"
            render={({ slots }) => (
              <div className="flex gap-2.5 justify-center mb-6">
                {slots.map((slot, index) => (
                  <div
                    key={index}
                    className={`w-12 h-14 border-navy rounded-xl flex justify-center text-2xl font-semibold leading-7 pry items-center transition ${
                      slot.isActive ? "border-orange" : ""
                    }`}
                  >
                    {slot.char}
                  </div>
                ))}
              </div>
            )}
          />
        </div>
        <Button
          className="btn"
          onClick={handleVerify}
          disabled={code.length !== 6}
        >
          <span className="font-bold regular leading-6 text-white">Verify</span>
        </Button>
        <p className="font-semibold muted text-xs leading-4">
          Sessions end after 30 minutes without activity. Every action is
          logged.
        </p>
      </div>
    </div>
  );
}
