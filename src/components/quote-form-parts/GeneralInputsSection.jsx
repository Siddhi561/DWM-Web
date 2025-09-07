
import React from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export const GeneralInputsSection = ({ formData, handleChange }) => (
  <div className="space-y-4">
    <div>
      <Label htmlFor="brandName" className="text-brand-soft-black font-semibold">Brand Name *</Label>
      <Input 
        id="brandName" 
        name="brandName" 
        value={formData.brandName} 
        onChange={handleChange} 
        placeholder="Your Company LLC" 
        required 
        className="mt-1 border-gray-300 focus:border-brand-orange focus:ring-brand-orange" 
      />
    </div>

    <div>
      <Label htmlFor="contactNumber" className="text-brand-soft-black font-semibold">Contact Number *</Label>
      <Input 
        id="contactNumber" 
        name="contactNumber" 
        type="tel" 
        value={formData.contactNumber} 
        onChange={handleChange} 
        placeholder="+1 (555) 000-0000" 
        required 
        className="mt-1 border-gray-300 focus:border-brand-orange focus:ring-brand-orange" 
      />
    </div>

    <div>
      <Label htmlFor="email" className="text-brand-soft-black font-semibold">Email Address *</Label>
      <Input 
        id="email" 
        name="email" 
        type="email" 
        value={formData.email} 
        onChange={handleChange} 
        placeholder="your@email.com" 
        required 
        className="mt-1 border-gray-300 focus:border-brand-orange focus:ring-brand-orange" 
      />
    </div>

    <div>
      <Label htmlFor="references" className="text-brand-soft-black font-semibold">References / Additional Notes</Label>
      <Textarea 
        id="references" 
        name="references" 
        value={formData.references} 
        onChange={handleChange} 
        placeholder="Any specific websites, styles, or requirements?" 
        rows={3} 
        className="mt-1 border-gray-300 focus:border-brand-orange focus:ring-brand-orange" 
      />
    </div>
  </div>
);
