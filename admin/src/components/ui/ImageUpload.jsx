import { Upload } from 'antd';
import { ImagePlus } from 'lucide-react';

/**
 * Single-image picker (no auto-upload — file is held until the form is saved).
 * @param {{ fileList: any[], onChange: (list:any[])=>void, existingUrl?: string }} props
 */
export default function ImageUpload({ fileList, onChange, existingUrl }) {
  return (
    <div className="space-y-2">
      <Upload
        listType="picture-card"
        accept="image/*"
        maxCount={1}
        beforeUpload={() => false}
        fileList={fileList}
        onChange={({ fileList: fl }) => onChange(fl.slice(-1))}
      >
        {fileList.length === 0 && (
          <div className="flex flex-col items-center text-gray-500">
            <ImagePlus size={18} />
            <span className="text-xs mt-1">Upload</span>
          </div>
        )}
      </Upload>
      {existingUrl && fileList.length === 0 && (
        <div className="flex items-center gap-2 text-xs text-gray-400">
          Current:
          <img src={existingUrl} alt="current" className="w-12 h-12 object-cover rounded border border-gray-200" />
        </div>
      )}
    </div>
  );
}
