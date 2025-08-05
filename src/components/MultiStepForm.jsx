import { useState } from "react";
import {
  User,
  Mail,
  Phone,
  MessageSquare,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Send,
} from "lucide-react";

const MultiStepForm = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    budget: "",
    timeline: "",
    description: "",
  });

  const steps = [
    { id: 1, title: "Personal Info", icon: User },
    { id: 2, title: "Project Details", icon: MessageSquare },
    { id: 3, title: "Requirements", icon: CheckCircle },
    { id: 4, title: "Submit", icon: Send },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
    alert("Thank you! Your message has been sent successfully.");
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6 fade-in-up">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                placeholder="Enter your full name"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                placeholder="Enter your email"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                placeholder="Enter your phone number"
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6 fade-in-up">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Project Type *
              </label>
              <select
                name="projectType"
                value={formData.projectType}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                required
              >
                <option value="">Select project type</option>
                <option value="web-app">Web Application</option>
                <option value="mobile-app">Mobile Application</option>
                <option value="ecommerce">E-commerce Website</option>
                <option value="portfolio">Portfolio Website</option>
                <option value="landing-page">Landing Page</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Budget Range *
              </label>
              <select
                name="budget"
                value={formData.budget}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                required
              >
                <option value="">Select budget range</option>
                <option value="under-5k">Under $5,000</option>
                <option value="5k-10k">$5,000 - $10,000</option>
                <option value="10k-25k">$10,000 - $25,000</option>
                <option value="25k-50k">$25,000 - $50,000</option>
                <option value="over-50k">Over $50,000</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Timeline *
              </label>
              <select
                name="timeline"
                value={formData.timeline}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                required
              >
                <option value="">Select timeline</option>
                <option value="1-2-weeks">1-2 weeks</option>
                <option value="1-month">1 month</option>
                <option value="2-3-months">2-3 months</option>
                <option value="3-6-months">3-6 months</option>
                <option value="6-months-plus">6+ months</option>
              </select>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6 fade-in-up">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Project Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 resize-none"
                placeholder="Describe your project requirements, goals, and any specific features you need..."
                required
              />
            </div>
            <div className="bg-primary-50 p-4 rounded-xl">
              <h4 className="font-semibold text-primary-800 mb-2">
                What happens next?
              </h4>
              <ul className="text-sm text-primary-700 space-y-1">
                <li>• I'll review your requirements within 24 hours</li>
                <li>• We'll schedule a consultation call</li>
                <li>• I'll provide a detailed proposal and timeline</li>
                <li>• Project kickoff and regular updates</li>
              </ul>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="text-center fade-in-up">
            <div className="mb-6">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Review Your Information
              </h3>
              <p className="text-gray-600">
                Please review your details before submitting
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl text-left space-y-3">
              <div>
                <span className="font-semibold text-gray-700">Name:</span>{" "}
                {formData.name}
              </div>
              <div>
                <span className="font-semibold text-gray-700">Email:</span>{" "}
                {formData.email}
              </div>
              <div>
                <span className="font-semibold text-gray-700">
                  Project Type:
                </span>{" "}
                {formData.projectType}
              </div>
              <div>
                <span className="font-semibold text-gray-700">Budget:</span>{" "}
                {formData.budget}
              </div>
              <div>
                <span className="font-semibold text-gray-700">Timeline:</span>{" "}
                {formData.timeline}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div
                className={`flex items-center justify-center w-12 h-12 rounded-full transition-all duration-300 ${
                  currentStep >= step.id
                    ? "primary-gradient text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                <step.icon className="h-6 w-6" />
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`flex-1 h-1 mx-4 transition-all duration-300 ${
                    currentStep > step.id ? "primary-gradient" : "bg-gray-200"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-4">
          {steps.map((step) => (
            <span
              key={step.id}
              className={`text-sm font-medium transition-all duration-300 ${
                currentStep >= step.id ? "text-primary-600" : "text-gray-500"
              }`}
            >
              {step.title}
            </span>
          ))}
        </div>
      </div>

      {/* Form Content */}
      <form onSubmit={handleSubmit} className="space-y-8">
        {renderStep()}

        {/* Navigation Buttons */}
        <div className="flex justify-between pt-6">
          {currentStep > 1 && (
            <button
              type="button"
              onClick={prevStep}
              className="flex items-center px-6 py-3 border-2 border-primary-600 text-primary-600 font-semibold rounded-xl hover:bg-primary-600 hover:text-white transition-all duration-300"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Previous
            </button>
          )}

          {currentStep < steps.length ? (
            <button
              type="button"
              onClick={nextStep}
              className="flex items-center px-6 py-3 primary-gradient text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 ml-auto"
            >
              Next
              <ArrowRight className="h-5 w-5 ml-2" />
            </button>
          ) : (
            <button
              type="submit"
              className="flex items-center px-8 py-3 success-gradient text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 ml-auto"
            >
              <Send className="h-5 w-5 mr-2" />
              Send Message
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default MultiStepForm;
