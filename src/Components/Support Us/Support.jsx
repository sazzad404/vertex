import React, { useEffect, useState } from "react"; // use কেটে দিলাম, লাগবে না
import { motion } from "framer-motion";
import { Heart, Send, CheckCircle, AlertCircle } from "lucide-react";
import emailjs from "@emailjs/browser";
import { useNavigate } from "react-router-dom"; // এটাই ঠিক
import toast from "react-hot-toast";

const Support = () => {
      useEffect(() => {
        window.scrollTo({ top: 0, left: 0 });
      }, []);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const navigate = useNavigate();
  const [isSending, setIsSending] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);

    emailjs
      .send(
        "service_0v19d1s",
        "template_fc99dsw",
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        "Jx64Kkg4GnWEjc7ay"
      )
      .then(() => {
        toast.success("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
        navigate("/");
      })
      .catch(() => {
        toast.error("Failed to send message. Try again.");
      })
      .finally(() => {
        setIsSending(false);
      });
  };

  return (
    <div className="min-h-screen w-full bg-[#FCF8F1] flex items-center justify-center px-6 py-20">
      <div className="max-w-7xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-4xl bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 p-16 shadow-3xl border border-amber-200"
        >
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              className="absolute top-10 right-10 text-yellow-200 opacity-30"
            >
              <Heart size={280} fill="currentColor" />
            </motion.div>
          </div>

          <div className="relative z-10 text-center">
            <motion.h1
              initial={{ opacity: 0, y: -40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 mb-8"
            >
              Get in Touch
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-2xl md:text-3xl text-amber-800 font-medium max-w-4xl mx-auto mb-16"
            >
              Have a question, feedback, or want to support us? We’d love to hear from you!
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="max-w-2xl mx-auto"
            >
              <form onSubmit={handleSubmit} className="space-y-8">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your Name"
                  className="w-full px-8 py-5 rounded-2xl text-lg border-2 border-amber-200 focus:border-orange-500 focus:outline-none bg-white/80 backdrop-blur"
                />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Your Email"
                  className="w-full px-8 py-5 rounded-2xl text-lg border-2 border-amber-200 focus:border-orange-500 focus:outline-none bg-white/80 backdrop-blur"
                />

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  placeholder="Your Message or Issue..."
                  className="w-full px-8 py-5 rounded-2xl text-lg border-2 border-amber-200 focus:border-orange-500 focus:outline-none resize-none bg-white/80 backdrop-blur"
                />

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  disabled={isSending}
                  className="w-full py-6 bg-gradient-to-r from-orange-600 to-amber-600 text-white text-xl font-bold rounded-2xl shadow-xl hover:shadow-orange-600/50 flex items-center justify-center gap-3 disabled:opacity-70"
                >
                  {isSending ? (
                    "Sending..."
                  ) : (
                    <>
                      <Send className="w-7 h-7" /> Send Message
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>

            <motion.p className="mt-16 text-xl text-amber-700 font-semibold">
              Every message matters. Thank you for reaching out
            </motion.p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Support;