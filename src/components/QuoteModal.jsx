
import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Send } from 'lucide-react';
import { BrandSection } from '@/components/quote-form-parts/BrandSection';
import { WebServicesSection } from '@/components/quote-form-parts/WebServicesSection';
import { MarketingSection } from '@/components/quote-form-parts/MarketingSection';
import { GeneralInputsSection } from '@/components/quote-form-parts/GeneralInputsSection';

export const initialQuoteFormData = {
  brandName: '',
  contactNumber: '',
  email: '',
  logoDesign: false,
  brandManual: false,
  brandManualPages: '',
  businessStationery: false,
  promoEmailNewsletter: false,
  socialMediaBanner: false,
  postFrequency: 'none',
  webDesignPages: '',
  webDevelopment: 'none',
  ecommerceDevelopment: 'none',
  seo: false,
  googleAds: false,
  conversionCampaign: false,
  references: '',
};

export const QuoteModal = ({ isOpen, onClose }) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState(initialQuoteFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setFormData(initialQuoteFormData);
    }
  }, [isOpen]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSwitchChange = (name, checked) => {
    setFormData((prev) => ({
      ...prev,
      [name]: checked,
    }));
  };
  
  const handleSelectChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (!formData.brandName || !formData.contactNumber || !formData.email) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields (Brand Name, Contact Number, and Email).",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    console.log("Quote Form Data:", formData);
    localStorage.setItem('quoteRequest', JSON.stringify(formData));

    const subject = `Quote Request from ${formData.brandName}`;
    const bodyParts = [];
    for (const key in formData) {
      if (formData[key] && formData[key] !== 'none') { 
        let value = formData[key];
        if (typeof value === 'boolean') value = value ? 'Yes' : 'No';
        const formattedKey = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
        bodyParts.push(`${formattedKey}: ${value}`);
      }
    }
    const body = bodyParts.join('%0D%0A'); 
    const mailtoLink = `mailto:customer@digiwebmark.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/%0D%0A/g, '\n'))}`;
    
    setTimeout(() => {
      toast({
        title: "Quote Request Submitted!",
        description: (
          <div>
            <p>Thank you for your interest. We've received your details and will get back to you soon.</p>
            <p className="mt-2 text-xs">For your records, you can also <a href={mailtoLink} target="_blank" rel="noopener noreferrer" className="underline text-brand-orange">click here to send the details via your email client</a> if a new tab didn't open.</p>
          </div>
        ),
        duration: 10000, 
      });
      setIsSubmitting(false);
      onClose(); 
    }, 1500);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[650px] max-h-[90vh] overflow-y-auto bg-brand-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-heading text-brand-black">Request a Personalized Quote</DialogTitle>
          <DialogDescription className="text-brand-soft-black">
            Tell us about your project. The more details you provide, the better we can tailor our services to your needs.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-6 py-4">
          <GeneralInputsSection formData={formData} handleChange={handleChange} />
          <BrandSection formData={formData} handleSwitchChange={handleSwitchChange} handleChange={handleChange} />
          <WebServicesSection formData={formData} handleSelectChange={handleSelectChange} handleChange={handleChange} />
          <MarketingSection formData={formData} handleSwitchChange={handleSwitchChange} />
          
          <DialogFooter className="mt-4">
            <Button type="button" variant="outline" onClick={onClose} className="mr-2">Cancel</Button>
            <Button type="submit" className="bg-brand-orange hover:bg-opacity-90 text-brand-white font-accent" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : <><Send size={18} className="mr-2" /> Submit Request</>}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
