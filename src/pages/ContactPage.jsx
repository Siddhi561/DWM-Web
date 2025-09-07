
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/components/ui/use-toast';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const ContactPage = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields (Name, Email, Message).",
        variant: "destructive",
      });
      return;
    }
    if (!formData.email.includes('@')) {
        toast({
          title: "Invalid Email",
          description: "Please enter a valid email address.",
          variant: "destructive",
        });
        return;
      }
    
    console.log("Form Data Submitted:", formData);
    // Store in localStorage for now
    localStorage.setItem('contactFormSubmission', JSON.stringify(formData));
    
    toast({
      title: "Message Sent!",
      description: "Thanks for contacting us. We'll get back to you shortly.",
    });
    setFormData({ name: '', email: '', company: '', service: '', message: '' });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold font-heading text-brand-black mb-4">Get In Touch</h1>
        <p className="text-lg text-brand-soft-black max-w-2xl mx-auto">
          We're here to help and answer any question you might have. We look forward to hearing from you!
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <Card className="bg-white shadow-xl p-6 md:p-8">
            <CardContent className="p-0">
              <h2 className="text-2xl font-heading font-semibold text-brand-black mb-6">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-brand-soft-black">Full Name</Label>
                  <Input id="name" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" required className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="email" className="text-brand-soft-black">Email Address</Label>
                  <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" required className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="company" className="text-brand-soft-black">Company (Optional)</Label>
                  <Input id="company" name="company" value={formData.company} onChange={handleChange} placeholder="Your Company Inc." className="mt-1" />
                </div>
                 <div>
                  <Label htmlFor="service" className="text-brand-soft-black">Service of Interest (Optional)</Label>
                  <select 
                    id="service" 
                    name="service" 
                    value={formData.service} 
                    onChange={handleChange}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 mt-1"
                  >
                    <option value="">Select a service</option>
                    <option value="SEO">SEO Optimization</option>
                    <option value="Social Media">Social Media Marketing</option>
                    <option value="Paid Ads">Paid Advertising (PPC)</option>
                    <option value="Website Optimization">Website Optimization</option>
                    <option value="Content Marketing">Content Marketing</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="message" className="text-brand-soft-black">Message</Label>
                  <Textarea id="message" name="message" value={formData.message} onChange={handleChange} placeholder="How can we help you?" required rows={5} className="mt-1" />
                </div>
                <Button type="submit" size="lg" className="w-full bg-brand-orange hover:bg-opacity-90 text-brand-white font-accent rounded-lg text-lg">
                  <Send size={18} className="mr-2" /> Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>

        {/* Contact Details & Map */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="space-y-8"
        >
          <Card className="bg-brand-soft-black text-brand-white shadow-xl p-6 md:p-8">
            <CardContent className="p-0">
              <h2 className="text-2xl font-heading font-semibold mb-6">Contact Information</h2>
              <div className="space-y-4">
                <div className="flex items-start">
                  <Phone size={20} className="text-brand-orange mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold">Phone</h3>
                    <a href="tel:+919588101459" className="hover:text-brand-orange transition-colors">+91 9588101459</a>
                  </div>
                </div>
                <div className="flex items-start">
                  <Mail size={20} className="text-brand-orange mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold">Email</h3>
                    <a href="mailto:customer@digiwebmark.com" className="hover:text-brand-orange transition-colors">customer@digiwebmark.com</a>
                  </div>
                </div>
                <div className="flex items-start">
                  <MapPin size={20} className="text-brand-orange mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold">Address</h3>
                    <p>Qutab Institutional Area, Hauz Khas, New Delhi, India – 110016</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white shadow-xl">
            <CardContent className="p-0">
              <div className="aspect-video w-full bg-brand-gray rounded-lg overflow-hidden">
                {/* OpenStreetMap placeholder. Actual map integration would require a library like Leaflet. */}
                <div className="w-full h-full flex items-center justify-center">
                    <img  class="w-full h-full object-cover" alt="Map showing DigiWebMark location in New Delhi" src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?q=80&w=2074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default ContactPage;
  

// import React, { useState } from "react";
// import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
// import { Mail, Phone, MapPin, Send } from "lucide-react";
// import { motion } from "framer-motion";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Textarea } from "@/components/ui/textarea";
// import { Card, CardContent } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { useToast } from "@/components/ui/use-toast";

// const ContactPage = () => {
//   const { toast } = useToast();
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     company: "",
//     phone: "",
//     subject: "",
//     message: ""
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!formData.name || !formData.email || !formData.message) {
//       toast({
//         title: "Missing Information",
//         description: "Please fill in all required fields (Name, Email, Message).",
//         variant: "destructive",
//       });
//       return;
//     }
//     if (!formData.email.includes("@")) {
//       toast({
//         title: "Invalid Email",
//         description: "Please enter a valid email address.",
//         variant: "destructive",
//       });
//       return;
//     }

//     localStorage.setItem("contactFormSubmission", JSON.stringify(formData));
//     toast({
//       title: "Message Sent!",
//       description: "Thanks for contacting us. We'll get back to you shortly.",
//     });

//     setFormData({ name: "", email: "", company: "", phone: "", subject: "", message: "" });
//   };

//   return (
//     <div className="min-h-screen bg-white text-gray-800 font-sans px-4 py-12 md:px-8 lg:px-16">
//       {/* Header Section */}
//       <div className="text-center mb-16">
//         <h1 className="text-4xl md:text-5xl font-bold mb-3">Contact us</h1>
//         <p className="text-lg text-gray-500">We would love to hear from you.</p>
//         <div className="mt-8 flex justify-center">
//           <img src="/contact-illustration.png" alt="Illustration" className="w-80 md:w-96" />
//         </div>
//       </div>

//       {/* Contact Form + Info Grid */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
//         {/* Left: Form */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5 }}
//         >
//           <Card className="shadow-xl p-6 md:p-8">
//             <CardContent className="p-0">
//               <h2 className="text-2xl font-semibold mb-6">Send us a message</h2>
//               <form onSubmit={handleSubmit} className="space-y-5">
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <div>
//                     <Label>Name</Label>
//                     <Input name="name" value={formData.name} onChange={handleChange} required />
//                   </div>
//                   <div>
//                     <Label>Company</Label>
//                     <Input name="company" value={formData.company} onChange={handleChange} />
//                   </div>
//                   <div>
//                     <Label>Phone</Label>
//                     <Input name="phone" value={formData.phone} onChange={handleChange} />
//                   </div>
//                   <div>
//                     <Label>Email</Label>
//                     <Input name="email" type="email" value={formData.email} onChange={handleChange} required />
//                   </div>
//                   <div className="md:col-span-2">
//                     <Label>Subject</Label>
//                     <Input name="subject" value={formData.subject} onChange={handleChange} />
//                   </div>
//                   <div className="md:col-span-2">
//                     <Label>Message</Label>
//                     <Textarea name="message" rows={4} value={formData.message} onChange={handleChange} required />
//                   </div>
//                 </div>
//                 <Button
//                   type="submit"
//                   className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium text-lg"
//                 >
//                   <Send className="mr-2" size={18} /> Send Message
//                 </Button>
//               </form>
//             </CardContent>
//           </Card>
//         </motion.div>

//         {/* Right: Contact Info */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5, delay: 0.2 }}
//           className="flex flex-col justify-between"
//         >
//           <Card className="bg-white shadow-xl p-6 md:p-8">
//             <CardContent className="p-0 space-y-6">
//               <h2 className="text-2xl font-semibold mb-4">Get in touch</h2>
//               <p className="text-gray-600 text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.</p>
//               <div className="space-y-4">
//                 <div className="flex items-start">
//                   <MapPin className="text-purple-500 mt-1 mr-3" />
//                   <p>Jalan Cempaka Wangi No 22, Jakarta – Indonesia</p>
//                 </div>
//                 <div className="flex items-start">
//                   <Mail className="text-purple-500 mt-1 mr-3" />
//                   <p>
//                     support@yourdomain.tld<br />
//                     hello@yourdomain.tld
//                   </p>
//                 </div>
//                 <div className="flex items-start">
//                   <Phone className="text-purple-500 mt-1 mr-3" />
//                   <p>
//                     +6221.2002.2012<br />
//                     +6221.2002.2013 (Fax)
//                   </p>
//                 </div>
//               </div>
//               <div className="mt-6">
//                 <p className="font-semibold mb-2">Follow our social media</p>
//                 <div className="flex space-x-4 text-purple-600 text-lg">
//                   <FaFacebookF className="hover:text-purple-800 cursor-pointer" />
//                   <FaTwitter className="hover:text-purple-800 cursor-pointer" />
//                   <FaInstagram className="hover:text-purple-800 cursor-pointer" />
//                   <FaLinkedinIn className="hover:text-purple-800 cursor-pointer" />
//                 </div>
//               </div>
//             </CardContent>
//           </Card>
//         </motion.div>
//       </div>
//     </div>
//   );
// };

// export default ContactPage;
