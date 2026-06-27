'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface IProps {
  attributes: unknown;
  selectedAttributes: Record<string, string>;
  onChange: (newAttributes: Record<string, string>) => void;
}

const ProductAttributes = ({ attributes, selectedAttributes, onChange }: IProps) => {
  if (!Array.isArray(attributes)) return null;

  const validAttributes = attributes.filter(
    (attr): attr is { name: string; values: string[] } =>
      typeof attr.name === 'string' && Array.isArray(attr.values),
  );

  const handleSelectAttribute = (name: string, value: string) => {
    onChange({
      ...selectedAttributes,
      [name]: value,
    });
  };

  return (
    <div className="mt-4 space-y-6">
      {validAttributes.map((attr, index) => (
        <div key={index}>
          <h4 className="font-medium mb-2">{attr.name}</h4>
          <Select
            value={selectedAttributes[attr.name] || ''}
            onValueChange={(value) => handleSelectAttribute(attr.name, value)}
            dir="rtl"
          >
            <SelectTrigger className="w-full border-gray-300">
              <SelectValue placeholder={`انتخاب ${attr.name.toLowerCase()}`} />
            </SelectTrigger>
            <SelectContent>
              {attr.values.map((value, idx) => (
                <SelectItem key={idx} value={value}>
                  {value}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      ))}
    </div>
  );
};

export default ProductAttributes;
