"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { ChevronLeft } from "lucide-react";
import LoginForm from "@/components/login-form";
import EmployeeRegistration from "@/components/employee-registeration";
import ScheduleAssessment from "@/components/schedule-assessment";
import EmployerRegistration from "@/components/employer-registeration";
import EmployerProfile from "@/components/employer-profile";
import EmployerAssessmentRequest from "@/components/employer-assessment-request";
import EmployerCandidateList from "@/components/employer-candidate-list";
import SuccessMessage from "@/components/success-message";

function ServicesPage() {
  const searchParams = useSearchParams();
  const [authView, setAuthView] = useState<"login" | "signup">("login");
  const [signupRole, setSignupRole] = useState<"employee" | "employer">("employee");
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    setAuthView(searchParams.get("mode") === "signup" ? "signup" : "login");
  }, [searchParams]);

  // Authentication state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState<"employer" | "employee" | null>(
    null
  );

  // Registration success states
  const [employeeRegistrationSuccess, setEmployeeRegistrationSuccess] =
    useState(false);
  const [employerRegistrationSuccess, setEmployerRegistrationSuccess] =
    useState(false);

  // Screen states
  const [employeeScreen, setEmployeeScreen] = useState<
    "registration" | "assessment"
  >("registration");
  const [employerScreen, setEmployerScreen] = useState<
    "registration" | "profile" | "assessment" | "candidates"
  >("registration");

  // Handle login
  const handleLogin = (type: "employer" | "employee") => {
    setIsLoggedIn(true);
    setUserType(type);

    // Set initial screen based on user type
    if (type === "employer") {
      // In a real app, check if user has completed registration
      // For demo, we'll assume new users need to register
      setEmployerScreen("registration");
    } else {
      setEmployeeScreen("registration");
    }
  };

  // Handle employee registration completion
  const handleEmployeeRegistrationComplete = () => {
    setIsLoggedIn(true);
    setUserType("employee");
    setEmployeeRegistrationSuccess(true);
    setShowPopup(true);
  };

  const handleEmployerRegistrationComplete = () => {
    setIsLoggedIn(true);
    setUserType("employer");
    setEmployerRegistrationSuccess(true);
    setShowPopup(true);
  };

  // Continue after employee registration success
  const continueToEmployeeAssessment = () => {
    setShowPopup(false);
    setEmployeeRegistrationSuccess(false);
    setIsLoggedIn(true);
    setUserType("employee");
    setEmployeeScreen("assessment");
  };

  // Continue after employer registration success
  const continueToEmployerProfile = () => {
    setShowPopup(false);
    setEmployerRegistrationSuccess(false);
    setIsLoggedIn(true);
    setUserType("employer");
    setEmployerScreen("profile");
  };

  return (
    <div className="min-h-screen bg-[#050e2d] relative overflow-x-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Image
          src="/images/servicespage/services-bg.png"
          alt="Background"
          fill
          priority
          className="object-cover opacity-100"
        />
      </div>

      <div className="relative z-10 pt-4">
        <div className="container mx-auto px-4 max-w-5xl">
          {!isLoggedIn ? (
            authView === "signup" ? (
              <div className="bg-gradient-to-r from-[#3a4a7b]/90 to-[#9ba3b9]/90 rounded-lg p-8 backdrop-blur-sm max-w-3xl mx-auto">
                <div className="mb-6 grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setSignupRole("employee")}
                    className={`rounded-md py-3 text-white ${
                      signupRole === "employee" ? "bg-blue-600" : "bg-gray-500/80"
                    }`}
                  >
                    Employee
                  </button>
                  <button
                    type="button"
                    onClick={() => setSignupRole("employer")}
                    className={`rounded-md py-3 text-white ${
                      signupRole === "employer" ? "bg-blue-600" : "bg-gray-500/80"
                    }`}
                  >
                    Employer
                  </button>
                </div>
                {signupRole === "employee" ? (
                  <EmployeeRegistration onNext={handleEmployeeRegistrationComplete} />
                ) : (
                  <EmployerRegistration onSubmit={handleEmployerRegistrationComplete} />
                )}
                <p className="mt-6 text-center text-gray-200">
                  Already have an account?{" "}
                  <button
                    type="button"
                    className="font-semibold text-[#f6c648]"
                    onClick={() => setAuthView("login")}
                  >
                    Login
                  </button>
                </p>
              </div>
            ) : (
              <div className="bg-gradient-to-r from-[#3a4a7b]/90 to-[#9ba3b9]/90 rounded-lg p-8 backdrop-blur-sm max-w-md mx-auto">
                <LoginForm onLogin={handleLogin} onSignUp={() => setAuthView("signup")} />
              </div>
            )
          ) : (
            // Logged in content
            <>
              {/* Back button - only shown on assessment screen */}
              {userType === "employee" && employeeScreen === "assessment" && (
                <button
                  onClick={() => setEmployeeScreen("registration")}
                  className="text-white mb-4"
                >
                  <ChevronLeft className="w-8 h-8" />
                </button>
              )}

              {/* Content Panel */}
              {userType === "employee" ? (
                <div className="bg-gradient-to-r from-[#3a4a7b]/90 to-[#9ba3b9]/90 rounded-lg p-8 backdrop-blur-sm">
                  {employeeRegistrationSuccess ? (
                    <SuccessMessage
                      asPopup={showPopup}
                      onClose={() => setShowPopup(false)}
                      title="Thank you!"
                      message="Your employee registration was received in this browser demo. SkillKwiz is not connected to a backend here, so these details are not saved on a server. You can continue to schedule an assessment."
                      buttonText="Continue to Assessment"
                      onContinue={continueToEmployeeAssessment}
                    />
                  ) : employeeScreen === "registration" ? (
                    <EmployeeRegistration
                      onNext={handleEmployeeRegistrationComplete}
                    />
                  ) : (
                    <ScheduleAssessment />
                  )}
                </div>
              ) : (
                <>
                  {/* Employer Screens */}
                  {employerRegistrationSuccess ? (
                    <div className="bg-gradient-to-r from-[#3a4a7b]/90 to-[#9ba3b9]/90 rounded-lg p-8 backdrop-blur-sm">
                      <SuccessMessage
                        asPopup={showPopup}
                        onClose={() => setShowPopup(false)}
                        title="Thank you!"
                        message="Your employer registration was received in this browser demo. SkillKwiz is not connected to a backend here, so these details are not saved on a server. You can continue to your profile."
                        buttonText="Continue to Profile"
                        onContinue={continueToEmployerProfile}
                      />
                    </div>
                  ) : employerScreen === "registration" ? (
                    <div className="bg-gradient-to-r from-[#3a4a7b]/90 to-[#9ba3b9]/90 rounded-lg p-8 backdrop-blur-sm">
                      <EmployerRegistration
                        onSubmit={handleEmployerRegistrationComplete}
                      />
                    </div>
                  ) : (
                    <>
                      {/* Employer Navigation Tabs */}
                      <div className="bg-[#b8bdc7] rounded-lg mb-4">
                        <div className="grid grid-cols-3 gap-1">
                          <button
                            onClick={() => setEmployerScreen("profile")}
                            className={`py-3 px-4 text-center text-white font-medium ${
                              employerScreen === "profile"
                                ? "bg-[#2d5184] rounded-lg"
                                : ""
                            }`}
                          >
                            Profile
                          </button>
                          <button
                            onClick={() => setEmployerScreen("assessment")}
                            className={`py-3 px-4 text-center text-white font-medium ${
                              employerScreen === "assessment"
                                ? "bg-[#2d5184] rounded-lg"
                                : ""
                            }`}
                          >
                            Assessment Request
                          </button>
                          <button
                            onClick={() => setEmployerScreen("candidates")}
                            className={`py-3 px-4 text-center text-white font-medium ${
                              employerScreen === "candidates"
                                ? "bg-[#2d5184] rounded-lg"
                                : ""
                            }`}
                          >
                            Candidate List
                          </button>
                        </div>
                      </div>

                      {/* Employer Content */}
                      <div className="bg-gradient-to-r from-[#3a4a7b]/90 to-[#9ba3b9]/90 rounded-lg p-8 backdrop-blur-sm">
                        {employerScreen === "profile" && <EmployerProfile />}
                        {employerScreen === "assessment" && (
                          <EmployerAssessmentRequest />
                        )}
                        {employerScreen === "candidates" && (
                          <EmployerCandidateList />
                        )}
                      </div>
                    </>
                  )}
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ServicesRoute() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#050e2d]" />}>
      <ServicesPage />
    </Suspense>
  );
}
