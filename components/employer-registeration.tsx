"use client";

import { useState } from "react";

interface EmployerRegistrationProps {
  onSubmit: () => void;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EmployerRegistration({ onSubmit }: EmployerRegistrationProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [phoneOtpSent, setPhoneOtpSent] = useState(false);
  const [authorized, setAuthorized] = useState<"yes" | "no" | "">("");
  const [department, setDepartment] = useState("Human Resources");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!firstName.trim()) nextErrors.firstName = "First name is required.";
    if (!lastName.trim()) nextErrors.lastName = "Last name is required.";
    if (!company.trim()) nextErrors.company = "Company name is required.";
    if (!email.trim()) nextErrors.email = "Email is required.";
    else if (!emailPattern.test(email.trim())) nextErrors.email = "Enter a valid email address.";
    if (!phone.trim()) nextErrors.phone = "Phone number is required.";
    else if (phone.replace(/\D/g, "").length < 10) {
      nextErrors.phone = "Enter a phone number with at least 10 digits.";
    }
    if (!authorized) nextErrors.authorized = "Select whether you are authorized to pay.";
    if (!department) nextErrors.department = "Select a department.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const reset = () => {
    setFirstName("");
    setLastName("");
    setCompany("");
    setEmail("");
    setPhone("");
    setEmailOtpSent(false);
    setPhoneOtpSent(false);
    setAuthorized("");
    setDepartment("Human Resources");
    setErrors({});
  };

  return (
    <div className="text-white">
      <h1 className="mb-2 text-center text-3xl font-semibold">Employer Registration</h1>
      <p className="mb-8 text-center text-sm text-gray-200">
        This form is a frontend demonstration. Details are not saved to a server.
      </p>

      <form
        className="space-y-6"
        onSubmit={(event) => {
          event.preventDefault();
          if (validate()) onSubmit();
        }}
      >
        <div>
          <label className="mb-2 block">Name</label>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <input
                type="text"
                placeholder="First Name"
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
                className="w-full rounded bg-[#333333] px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
              />
              {errors.firstName && <p className="mt-1 text-sm text-red-300">{errors.firstName}</p>}
            </div>
            <div>
              <input
                type="text"
                placeholder="Last Name"
                value={lastName}
                onChange={(event) => setLastName(event.target.value)}
                className="w-full rounded bg-[#333333] px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
              />
              {errors.lastName && <p className="mt-1 text-sm text-red-300">{errors.lastName}</p>}
            </div>
          </div>
        </div>

        <div>
          <label className="mb-2 block">Company</label>
          <input
            type="text"
            placeholder="Enter Company Name"
            value={company}
            onChange={(event) => setCompany(event.target.value)}
            className="w-full rounded bg-[#333333] px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
          />
          {errors.company && <p className="mt-1 text-sm text-red-300">{errors.company}</p>}
        </div>

        <div>
          <label className="mb-2 block">Email</label>
          <div className="flex">
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="flex-1 rounded-l bg-[#333333] px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
            />
            <button
              type="button"
              className="rounded-r bg-[#333333] px-4 py-3 text-white hover:bg-[#444444]"
              onClick={() => {
                if (!emailPattern.test(email.trim())) {
                  setErrors((current) => ({
                    ...current,
                    email: "Enter a valid email address before requesting an OTP.",
                  }));
                  return;
                }
                setEmailOtpSent(true);
              }}
            >
              Get OTP
            </button>
          </div>
          {errors.email && <p className="mt-1 text-sm text-red-300">{errors.email}</p>}
          {emailOtpSent && (
            <div className="mt-2">
              <input
                type="text"
                placeholder="Enter OTP"
                className="w-40 rounded bg-[#333333] px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
              />
              <p className="mt-1 text-xs text-gray-300">OTP delivery is simulated in this demo.</p>
            </div>
          )}
        </div>

        <div>
          <label className="mb-2 block">Phone</label>
          <div className="flex">
            <input
              type="tel"
              placeholder="Enter Phone No."
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              className="flex-1 rounded-l bg-[#333333] px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
            />
            <button
              type="button"
              className="rounded-r bg-[#333333] px-4 py-3 text-white hover:bg-[#444444]"
              onClick={() => {
                if (phone.replace(/\D/g, "").length < 10) {
                  setErrors((current) => ({
                    ...current,
                    phone: "Enter a phone number with at least 10 digits.",
                  }));
                  return;
                }
                setPhoneOtpSent(true);
              }}
            >
              Get OTP
            </button>
          </div>
          {errors.phone && <p className="mt-1 text-sm text-red-300">{errors.phone}</p>}
          {phoneOtpSent && (
            <div className="mt-2">
              <input
                type="text"
                placeholder="Enter OTP"
                className="w-40 rounded bg-[#333333] px-4 py-3 text-white placeholder-gray-400 focus:outline-none"
              />
              <p className="mt-1 text-xs text-gray-300">OTP delivery is simulated in this demo.</p>
            </div>
          )}
        </div>

        <div>
          <label className="mb-2 block">Are you Authorized to Pay ?</label>
          <div className="mb-4 flex items-center space-x-6">
            <label className="flex items-center">
              <input
                type="radio"
                name="authorized"
                className="mr-2"
                checked={authorized === "yes"}
                onChange={() => setAuthorized("yes")}
              />
              Yes
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="authorized"
                className="mr-2"
                checked={authorized === "no"}
                onChange={() => setAuthorized("no")}
              />
              No
            </label>
          </div>
          {errors.authorized && <p className="text-sm text-red-300">{errors.authorized}</p>}
        </div>

        <div>
          <label className="mb-2 block">Department</label>
          <select
            value={department}
            onChange={(event) => setDepartment(event.target.value)}
            className="w-full rounded bg-[#333333] px-4 py-3 text-white focus:outline-none"
          >
            <option>Human Resources</option>
            <option>Engineering</option>
            <option>Marketing</option>
            <option>Sales</option>
            <option>Finance</option>
          </select>
        </div>

        <div className="mt-8 flex justify-center gap-4">
          <button
            type="submit"
            className="rounded bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] px-10 py-2 text-white hover:opacity-90"
          >
            Submit
          </button>
          <button
            type="button"
            onClick={reset}
            className="rounded bg-[#333333] px-10 py-2 text-white hover:bg-[#444444]"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
