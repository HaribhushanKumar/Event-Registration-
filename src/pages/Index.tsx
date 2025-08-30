import React, { useState, useEffect } from "react";
import EventRegistrationForm from "@/components/EventRegistrationForm";
import ParticipantCounter from "@/components/ParticipantCounter";
import SuccessAlert from "@/components/SuccessAlert";
import { Sparkles, Calendar, MapPin } from "lucide-react";
import Footer from "@/components/Footer";

export interface Participant {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  organization: string;
  registrationDate: string;
}

const Index: React.FC = () => {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [lastRegisteredName, setLastRegisteredName] = useState("");

  useEffect(() => {
    // Load participants from localStorage on component mount
    const savedParticipants = localStorage.getItem("eventParticipants");
    if (savedParticipants) {
      setParticipants(JSON.parse(savedParticipants));
    }
  }, []);

  const handleRegistration = (participant: Omit<Participant, "id" | "registrationDate">) => {
    const newParticipant: Participant = {
      ...participant,
      id: Math.random().toString(36).substring(7),
      registrationDate: new Date().toISOString(),
    };

    const updatedParticipants = [...participants, newParticipant];
    setParticipants(updatedParticipants);
    
    // Save to localStorage (mock database)
    localStorage.setItem("eventParticipants", JSON.stringify(updatedParticipants));
    
    setLastRegisteredName(`${participant.firstName} ${participant.lastName}`);
    setShowSuccess(true);

    // Hide success message after 5 seconds
    setTimeout(() => {
      setShowSuccess(false);
    }, 5000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>
      
      {/* Floating orbs */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
      <div className="absolute top-40 right-20 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
      <div className="absolute -bottom-20 left-1/2 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>

      <div className="relative z-10">
        <div className="container mx-auto px-4 py-8">
          {/* Header Section */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-lg rounded-full mb-6 border border-white/20">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent">
              Tech Innovation Summit 2025
            </h1>
            
            <p className="text-xl md:text-2xl text-white/80 mb-8 max-w-3xl mx-auto">
              Join industry leaders and innovators for a transformative experience in technology and innovation
            </p>

            {/* Event Details */}
            <div className="flex flex-col md:flex-row justify-center items-center gap-8 text-white/90 mb-8">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-purple-300" />
                <span>December 15-16, 2025</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-blue-300" />
                <span>Presidency University</span>
              </div>
            </div>
          </div>

          {/* Success Alert */}
          {showSuccess && (
            <div className="mb-8">
              <SuccessAlert name={lastRegisteredName} onClose={() => setShowSuccess(false)} />
            </div>
          )}

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* Registration Form */}
            <div className="lg:col-span-2">
              <EventRegistrationForm onSubmit={handleRegistration} />
            </div>

            {/* Participant Counter */}
            <div className="lg:col-span-1">
              <ParticipantCounter count={participants.length} />
            </div>
          </div>

          {/* Features Section */}
          <div className="mt-16 text-center">
            <h2 className="text-3xl font-bold text-white mb-8">What to Expect</h2>
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {[
                { title: "Keynote Speakers", desc: "Industry leaders sharing insights" },
                { title: "Networking", desc: "Connect with like-minded professionals" },
                { title: "Workshops", desc: "Hands-on learning experiences" }
              ].map((feature, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
                  <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-white/70">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
};

export default Index;
