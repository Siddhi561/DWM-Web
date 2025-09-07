
import React from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export const WebServicesSection = ({ formData, handleSelectChange, handleChange }) => (
  <div className="space-y-4 p-4 border border-gray-200 rounded-lg">
    <h3 className="text-lg font-semibold font-heading text-brand-black mb-3">Web Design & Development</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
      <div>
        <Label htmlFor="postFrequency" className="text-brand-soft-black">Posts Frequency (Social Media)</Label>
        <Select name="postFrequency" onValueChange={(value) => handleSelectChange('postFrequency', value)} value={formData.postFrequency || 'none'}>
          <SelectTrigger className="w-full mt-1 border-gray-300 focus:border-brand-orange focus:ring-brand-orange">
            <SelectValue placeholder="Select post frequency" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Weekly">Weekly Posts</SelectItem>
            <SelectItem value="Daily">Daily Posts</SelectItem>
            <SelectItem value="Calendar">Calendar Design</SelectItem>
            <SelectItem value="none">None</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="webDesignPages" className="text-brand-soft-black">Web Designing – Number of pages</Label>
        <Input 
          id="webDesignPages" 
          name="webDesignPages" 
          type="number" 
          value={formData.webDesignPages} 
          onChange={handleChange} 
          placeholder="e.g., 5" 
          className="mt-1 border-gray-300 focus:border-brand-orange focus:ring-brand-orange" 
          min="0" 
        />
      </div>

      <div>
        <Label htmlFor="webDevelopment" className="text-brand-soft-black">Web Development</Label>
        <Select name="webDevelopment" onValueChange={(value) => handleSelectChange('webDevelopment', value)} value={formData.webDevelopment || 'none'}>
          <SelectTrigger className="w-full mt-1 border-gray-300 focus:border-brand-orange focus:ring-brand-orange">
            <SelectValue placeholder="Select web development type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Static">Static</SelectItem>
            <SelectItem value="Dynamic">Dynamic</SelectItem>
            <SelectItem value="none">None</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="ecommerceDevelopment" className="text-brand-soft-black">E-commerce Web Development</Label>
        <Select name="ecommerceDevelopment" onValueChange={(value) => handleSelectChange('ecommerceDevelopment', value)} value={formData.ecommerceDevelopment || 'none'}>
          <SelectTrigger className="w-full mt-1 border-gray-300 focus:border-brand-orange focus:ring-brand-orange">
            <SelectValue placeholder="Select e-commerce type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Static">Static E-commerce</SelectItem>
            <SelectItem value="Dynamic">Dynamic E-commerce</SelectItem>
            <SelectItem value="none">None</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  </div>
);
  