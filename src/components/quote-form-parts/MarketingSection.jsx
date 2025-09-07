
import React from 'react';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';

export const MarketingSection = ({ formData, handleSwitchChange }) => (
  <div className="space-y-4 p-4 border border-gray-200 rounded-lg">
    <h3 className="text-lg font-semibold font-heading text-brand-black mb-3">Digital Marketing</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 items-center">
      <div className="flex items-center justify-between">
        <Label htmlFor="seo" className="text-brand-soft-black flex-grow">Search Engine Optimization (SEO)</Label>
        <Switch id="seo" name="seo" checked={formData.seo} onCheckedChange={(checked) => handleSwitchChange('seo', checked)} />
      </div>

      <div className="flex items-center justify-between">
        <Label htmlFor="googleAds" className="text-brand-soft-black flex-grow">Google Ads / Brand Awareness</Label>
        <Switch id="googleAds" name="googleAds" checked={formData.googleAds} onCheckedChange={(checked) => handleSwitchChange('googleAds', checked)} />
      </div>

      <div className="flex items-center justify-between col-span-1 md:col-span-2">
        <Label htmlFor="conversionCampaign" className="text-brand-soft-black flex-grow">Conversion Campaign (Lead Generation, Sales)</Label>
        <Switch id="conversionCampaign" name="conversionCampaign" checked={formData.conversionCampaign} onCheckedChange={(checked) => handleSwitchChange('conversionCampaign', checked)} />
      </div>
    </div>
  </div>
);
  