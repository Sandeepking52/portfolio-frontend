import { useState } from "react";
import { MdEmail, MdPhoneAndroid, MdLocationOn } from "react-icons/md";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status) setStatus("");
  };

  const validateForm = () => {
    const { name, email, message } = form;
    if (!name.trim()) return setStatus("Please enter your name") || false;
    if (!email.trim()) return setStatus("Please enter your email") || false;
    if (!/\S+@\S+\.\S+/.test(email)) return setStatus("Please enter a valid email address") || false;
    if (!message.trim()) return setStatus("Please enter your message") || false;
    if (message.trim().length < 10) return setStatus("Message should be at least 10 characters long") || false;
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);
    setStatus("");

    try {
      const response = await fetch("http://localhost:8080/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error) {
      console.error("Contact form error:", error);
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusMessage = () => {
    switch (status) {
      case "success":
        return {
          text: "Thank you! Your message has been sent successfully.",
          className: "text-green-600 bg-green-50 border-green-200 dark:text-green-400 dark:bg-green-900 dark:border-green-700",
        };
      case "error":
        return {
          text: "Oops! Something went wrong. Please try again.",
          className: "text-red-600 bg-red-50 border-red-200 dark:text-red-400 dark:bg-red-900 dark:border-red-700",
        };
      default:
        return {
          text: status,
          className: "text-orange-600 bg-orange-50 border-orange-200 dark:text-orange-400 dark:bg-orange-900 dark:border-orange-700",
        };
    }
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-500">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 dark:text-white mb-4 sm:mb-6">Get In Touch</h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Have a project in mind? Let's discuss how we can bring your ideas to life. I'd love to hear from you!
          </p>
          <div className="w-16 sm:w-20 md:w-24 h-1 bg-blue-600 dark:bg-yellow-400 mx-auto rounded-full mt-4 sm:mt-6"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Info Box */}
          <div className="space-y-6 sm:space-y-8 lg:space-y-10">
            <div className="bg-white dark:bg-gray-800 p-6 sm:p-8 lg:p-10 rounded-2xl shadow-xl">
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800 dark:text-white mb-4 sm:mb-6">Let's Connect</h3>
              <div className="space-y-4 sm:space-y-6">
                {/* Email */}
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <MdEmail className="text-xl sm:text-2xl" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-white text-sm sm:text-base">Email</h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">upadhyayjirajujio@gmail.com</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center text-green-600 dark:text-green-400">
                    <MdPhoneAndroid className="text-xl sm:text-2xl" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-white text-sm sm:text-base">Phone</h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">+91 9565787608</p>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center text-purple-600 dark:text-purple-400">
                    <MdLocationOn className="text-xl sm:text-2xl" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 dark:text-white text-sm sm:text-base">Location</h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">Lucknow, India</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6 sm:p-8 rounded-2xl text-white">
              <h4 className="font-bold text-lg sm:text-xl mb-2">Quick Response</h4>
              <p className="text-sm sm:text-base opacity-90">I typically respond within 24 hours. For urgent matters, feel free to call directly.</p>
            </div>
          </div>

          {/* Right Form Box */}
          <div className="bg-white dark:bg-gray-800 p-6 sm:p-8 lg:p-10 rounded-2xl shadow-xl">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800 dark:text-white mb-6 sm:mb-8">Send Message</h3>
            {status && (
              <div className={`mb-4 sm:mb-6 p-3 sm:p-4 rounded-lg border text-sm sm:text-base ${getStatusMessage().className}`}>
                {getStatusMessage().text}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm sm:text-base font-medium text-gray-700 dark:text-gray-200 mb-2">Full Name *</label>
                <input type="text" id="name" name="name" value={form.name} onChange={handleChange} placeholder="Enter your full name" required className="w-full p-3 sm:p-4 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 text-sm sm:text-base" />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm sm:text-base font-medium text-gray-700 dark:text-gray-200 mb-2">Email Address *</label>
                <input type="email" id="email" name="email" value={form.email} onChange={handleChange} placeholder="Enter your email address" required className="w-full p-3 sm:p-4 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 text-sm sm:text-base" />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm sm:text-base font-medium text-gray-700 dark:text-gray-200 mb-2">Your Message *</label>
                <textarea id="message" name="message" rows="5" value={form.message} onChange={handleChange} placeholder="Tell me about your project or ask any questions..." required className="w-full p-3 sm:p-4 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 resize-none text-sm sm:text-base"></textarea>
                <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">Minimum 100 characters ({form.message.length}/100)</div>
              </div>

              <button type="submit" disabled={isSubmitting} className={`w-full py-3 sm:py-4 px-6 rounded-lg font-semibold text-sm sm:text-base transition-all duration-200 transform hover:scale-105 ${isSubmitting ? "bg-gray-400 cursor-not-allowed" : "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl"}`}>
                {isSubmitting ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </span>
                ) : (
                  "Send Message "
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
