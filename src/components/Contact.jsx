
import { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  Mail,
  MapPin,
  Github,
  Linkedin,
  Send,
  CheckCircle,
} from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    from_name: "",
    from_email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formData,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      setStatus("success");

      setFormData({
        from_name: "",
        from_email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error(error);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section
        id="contact"
        className="bg-[#0B1020] py-24 px-6"
      >
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <p className="text-purple-400 tracking-[4px] uppercase text-sm">
              Get In Touch
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
              Let's <span className="text-purple-400">Connect</span>
            </h2>

            <p className="text-gray-400 mt-5">
              Have an opportunity or project? Let's talk!
            </p>

            <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto mt-5 rounded-full" />
          </div>

          <div className="grid lg:grid-cols-2 gap-12">

            {/* Contact Information */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-5">
                Let's Work Together
              </h3>

              <p className="text-gray-400 leading-8 mb-8">
                I am actively looking for Software Developer
                and Full Stack Developer opportunities.
                Feel free to contact me for professional
                opportunities and collaborations.
              </p>

              <div className="space-y-6">

                <a
                  href="mailto:YOUR_EMAIL@gmail.com"
                  className="flex items-center gap-4 text-gray-300 hover:text-purple-400"
                >
                  <Mail className="text-purple-400" />
                  karthicksanjeevi725@gmail.com
                </a>

                <div className="flex items-center gap-4 text-gray-300">
                  <MapPin className="text-purple-400" />
                  Madurai, Tamil Nadu, India
                </div>

              </div>

              <h4 className="text-white font-semibold mt-10 mb-5">
                Connect With Me
              </h4>

              <div className="flex gap-4">

                <a
                  href="https://github.com/Karthi0106"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-4 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-purple-600 transition"
                >
                  <Github size={22} />
                </a>

                <a
                  href="YOUR_LINKEDIN_URL"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-4 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-purple-600 transition"
                >
                  <Linkedin size={22} />
                </a>

              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-8">

              <h3 className="text-2xl font-bold text-white mb-7">
                Send Me a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">

                {[
                  { name: "from_name", label: "Your Name", type: "text" },
                  { name: "from_email", label: "Your Email", type: "email" },
                  { name: "subject", label: "Subject", type: "text" },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="block text-gray-300 mb-2">
                      {field.label}
                    </label>

                    <input
                      type={field.type}
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleChange}
                      required
                      placeholder={`Enter ${field.label.toLowerCase()}`}
                      className="w-full p-4 rounded-xl bg-[#11182B] border border-white/10 text-white outline-none focus:border-purple-500"
                    />
                  </div>
                ))}

                <div>
                  <label className="block text-gray-300 mb-2">
                    Your Message
                  </label>

                  <textarea
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Write your message..."
                    className="w-full p-4 rounded-xl bg-[#11182B] border border-white/10 text-white outline-none focus:border-purple-500 resize-none"
                  />
                </div>

                {status === "success" && (
                  <p className="text-green-400 flex gap-2 items-center">
                    <CheckCircle size={18} />
                    Message sent successfully!
                  </p>
                )}

                {status === "error" && (
                  <p className="text-red-400">
                    Failed to send. Please try again.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex justify-center items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold hover:scale-[1.02] transition disabled:opacity-50"
                >
                  {loading ? "Sending..." : "Send Message"}
                  <Send size={18} />
                </button>

              </form>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#070B18] border-t border-white/10 py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">

          <h3 className="text-white font-bold text-xl">
            Karthick<span className="text-purple-400">.</span>
          </h3>

          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Karthick Sanjeevi.
            All rights reserved.
          </p>

          <a
            href="#home"
            className="text-gray-400 hover:text-purple-400"
          >
            Back to Top ↑
          </a>

        </div>
      </footer>
    </>
  );
};

export default Contact;
