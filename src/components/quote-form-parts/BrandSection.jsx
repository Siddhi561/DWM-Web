
import React from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';

export const BrandSection = ({ formData, handleSwitchChange, handleChange }) => (
  <div className="space-y-4 p-4 border border-gray-200 rounded-lg">
    <h3 className="text-lg font-semibold font-heading text-brand-black mb-3">Branding & Design</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 items-start">
      <div className="flex items-center justify-between col-span-1 md:col-span-2">
        <Label htmlFor="logoDesign" className="text-brand-soft-black flex-grow">Logo Design / Brand Identity</Label>
        <Switch id="logoDesign" name="logoDesign" checked={formData.logoDesign} onCheckedChange={(checked) => handleSwitchChange('logoDesign', checked)} />
      </div>
      
      <div className="flex items-center justify-between col-span-1 md:col-span-2">
        <Label htmlFor="brandManual" className="text-brand-soft-black flex-grow">Brand Manual – Brochure/Catalog</Label>
        <Switch id="brandManual" name="brandManual" checked={formData.brandManual} onCheckedChange={(checked) => handleSwitchChange('brandManual', checked)} />
      </div>
      
      {formData.brandManual && (
        <div className="col-span-1 md:col-span-2">
          <Label htmlFor="brandManualPages" className="text-brand-soft-black">Number of Pages (Brand Manual)</Label>
          <Input 
            id="brandManualPages" 
            name="brandManualPages" 
            type="number" 
            value={formData.brandManualPages} 
            onChange={handleChange} 
            placeholder="e.g., 10" 
            className="mt-1 border-gray-300 focus:border-brand-orange focus:ring-brand-orange" 
            min="1" 
          />
        </div>
      )}

      <div className="flex items-center justify-between col-span-1 md:col-span-2">
        <Label htmlFor="businessStationery" className="text-brand-soft-black flex-grow">Business Stationery (Card, Letterhead, Envelope)</Label>
        <Switch id="businessStationery" name="businessStationery" checked={formData.businessStationery} onCheckedChange={(checked) => handleSwitchChange('businessStationery', checked)} />
      </div>
      
      <div className="flex items-center justify-between col-span-1 md:col-span-2">
        <Label htmlFor="promoEmailNewsletter" className="text-brand-soft-black flex-grow">Promotional Email Newsletter Design</Label>
        <Switch id="promoEmailNewsletter" name="promoEmailNewsletter" checked={formData.promoEmailNewsletter} onCheckedChange={(checked) => handleSwitchChange('promoEmailNewsletter', checked)} />
      </div>

      <div className="flex items-center justify-between col-span-1 md:col-span-2">
        <Label htmlFor="socialMediaBanner" className="text-brand-soft-black flex-grow">Social Media Promotional Banner / Cover Page</Label>
        <Switch id="socialMediaBanner" name="socialMediaBanner" checked={formData.socialMediaBanner} onCheckedChange={(checked) => handleSwitchChange('socialMediaBanner', checked)} />
      </div>
    </div>
  </div>
);
  