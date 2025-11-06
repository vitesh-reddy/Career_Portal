import React from 'react';
import { Input } from '@components/ui/input';
import { Label } from '@components/ui/label';

interface CompensationSectionProps {
  formData: {
    stipend: string;
    ctc: string;
    bond: string;
  };
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const CompensationSection: React.FC<CompensationSectionProps> = ({ formData, onChange }) => {
  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <i className="fas fa-money-bill-wave text-green-600"></i>
        Compensation
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <Label htmlFor="stipend">Stipend (₹/month)</Label>
          <Input
            id="stipend"
            name="stipend"
            type="number"
            value={formData.stipend}
            onChange={onChange}
            placeholder="e.g., 50000"
          />
        </div>
        <div>
          <Label htmlFor="ctc">CTC (LPA)</Label>
          <Input
            id="ctc"
            name="ctc"
            value={formData.ctc}
            onChange={onChange}
            placeholder="e.g., 12 LPA"
          />
        </div>
        <div>
          <Label htmlFor="bond">Bond Period</Label>
          <Input
            id="bond"
            name="bond"
            value={formData.bond}
            onChange={onChange}
            placeholder="e.g., 2 years or NA"
          />
        </div>
      </div>
    </div>
  );
};

export default CompensationSection;
