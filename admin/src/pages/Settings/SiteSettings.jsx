import { useState, useEffect } from 'react';
import { Input, Switch, Tabs, Upload } from 'antd';
import { Save, ImagePlus } from 'lucide-react';
import { toast } from 'react-toastify';
import { PageHeader } from '../../components/ui/PageHeader.jsx';
import {
  useGetAllSettingsQuery, useUpsertSettingMutation, useUploadSettingImageMutation,
} from '../../api/adminApi.js';

const SETTING_GROUPS = {
  seo: [
    { key: 'site_title',       label: 'Site Title',       type: 'text' },
    { key: 'site_description', label: 'Meta Description', type: 'textarea' },
    { key: 'site_keywords',    label: 'Keywords',         type: 'text' },
  ],
  contact: [
    { key: 'contact_phone',   label: 'Phone',   type: 'text' },
    { key: 'contact_email',   label: 'Email',   type: 'text' },
    { key: 'contact_address', label: 'Address', type: 'text' },
    { key: 'whatsapp_number', label: 'WhatsApp Number (international format)', type: 'text' },
  ],
  social: [
    { key: 'social_facebook',  label: 'Facebook URL',  type: 'text' },
    { key: 'social_instagram', label: 'Instagram URL', type: 'text' },
    { key: 'social_youtube',   label: 'YouTube URL',   type: 'text' },
  ],
  ui: [
    { key: 'stats_students', label: 'Students Count',  type: 'text' },
    { key: 'stats_placed',   label: 'Placed Count',    type: 'text' },
    { key: 'stats_courses',  label: 'Courses Count',   type: 'text' },
    { key: 'stats_centres',  label: 'Centres Count',   type: 'text' },
  ],
};

const SettingField = ({ setting, value, onSave, saving }) => {
  const [localVal, setLocalVal] = useState('');
  useEffect(() => {
    setLocalVal(typeof value === 'object' ? JSON.stringify(value) : String(value ?? ''));
  }, [value]);
  const handleSave = () => onSave(setting.key, localVal);
  return (
    <div className="flex flex-col sm:flex-row sm:items-start gap-3 py-4 border-b border-gray-100 last:border-0">
      <div className="flex-1">
        <label className="block text-sm font-medium text-gray-700 mb-1.5">{setting.label}</label>
        {setting.type === 'textarea' ? (
          <Input.TextArea value={localVal} onChange={(e) => setLocalVal(e.target.value)} rows={3} className="text-sm" />
        ) : (
          <Input value={localVal} onChange={(e) => setLocalVal(e.target.value)} className="text-sm" onPressEnter={handleSave} />
        )}
        <p className="text-xs text-gray-400 mt-0.5 font-mono">key: {setting.key}</p>
      </div>
      <button onClick={handleSave} disabled={saving}
        className="sm:mt-7 px-3 py-1.5 bg-primary-800 text-white text-xs font-semibold rounded-neu-sm hover:bg-primary-900 transition-colors disabled:opacity-60 flex items-center gap-1 self-start">
        <Save size={12} /> Save
      </button>
    </div>
  );
};

const AnnouncementBar = ({ value, onSave, saving }) => {
  const parsed = typeof value === 'object' ? value : { text: '', show: false, type: 'info' };
  const [bar, setBar] = useState(parsed);
  useEffect(() => { if (typeof value === 'object') setBar(value); }, [value]);
  return (
    <div className="py-4 border-b border-gray-100 space-y-3">
      <p className="text-sm font-medium text-gray-700">Announcement Bar</p>
      <div className="flex items-center gap-3">
        <Switch checked={bar.show} onChange={(checked) => setBar((b) => ({ ...b, show: checked }))} />
        <span className="text-sm text-gray-600">{bar.show ? 'Visible' : 'Hidden'}</span>
      </div>
      <Input value={bar.text} onChange={(e) => setBar((b) => ({ ...b, text: e.target.value }))} placeholder="Announcement message…" />
      <button onClick={() => onSave('announcement_bar', bar)} disabled={saving}
        className="px-3 py-1.5 bg-primary-800 text-white text-xs font-semibold rounded-neu-sm hover:bg-primary-900 flex items-center gap-1 disabled:opacity-60">
        <Save size={12} /> Save
      </button>
    </div>
  );
};

const DirectorPanel = ({ settings, onSave, saving }) => {
  const [name, setName]       = useState('');
  const [title, setTitle]     = useState('');
  const [message, setMessage] = useState('');
  const [photo, setPhoto]     = useState('');
  const [uploadImg, { isLoading: uploading }] = useUploadSettingImageMutation();

  useEffect(() => {
    setName(settings['director.name'] ?? '');
    setTitle(settings['director.title'] ?? '');
    setMessage(settings['director.message'] ?? '');
    setPhoto(settings['director.photo'] ?? '');
  }, [settings]);

  const pickPhoto = async (file) => {
    try {
      const fd = new FormData();
      fd.append('image', file);
      const res = await uploadImg(fd).unwrap();
      const url = res?.data?.url;
      if (url) { setPhoto(url); toast.success('Photo uploaded — remember to Save'); }
    } catch { toast.error('Upload failed'); }
    return false; // prevent antd auto-upload
  };

  const saveAll = async () => {
    await onSave('director.name', name);
    await onSave('director.title', title);
    await onSave('director.message', message);
    await onSave('director.photo', photo);
    toast.success('Director info saved');
  };

  return (
    <div className="neu-card p-3 sm:p-5 space-y-4">
      <div className="flex flex-col sm:flex-row gap-5">
        <div className="text-center">
          <p className="text-sm font-medium text-gray-700 mb-2 text-left">Director Photo</p>
          {photo ? (
            <img src={photo} alt="director" className="w-32 h-32 rounded-xl object-cover mx-auto border border-gray-200" />
          ) : (
            <div className="w-32 h-32 rounded-xl bg-gray-100 flex items-center justify-center text-gray-400 mx-auto">No photo</div>
          )}
          <Upload accept="image/*" showUploadList={false} beforeUpload={pickPhoto} className="block mt-2">
            <button className="px-3 py-1.5 neu-btn shadow-neu-sm text-xs text-primary-800 flex items-center gap-1 mx-auto" disabled={uploading}>
              <ImagePlus size={13} /> {uploading ? 'Uploading…' : 'Upload Photo'}
            </button>
          </Upload>
        </div>

        <div className="flex-1 space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Director Name</label>
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Mr. Ramesh Kumar" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Designation / Title</label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Founder & Director" />
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Director&apos;s Message</label>
        <Input.TextArea value={message} onChange={(e) => setMessage(e.target.value)} rows={7}
          placeholder="Write the director's message… (use blank lines to separate paragraphs)" />
        <p className="text-xs text-gray-400 mt-1">Tip: press Enter twice between paragraphs.</p>
      </div>

      <button onClick={saveAll} disabled={saving || uploading}
        className="px-4 py-2 bg-primary-800 text-white text-sm font-semibold rounded-neu-btn shadow-neu hover:bg-primary-900 flex items-center gap-2 disabled:opacity-60">
        <Save size={14} /> Save Director Info
      </button>
    </div>
  );
};

export default function SiteSettings() {
  const { data, isLoading } = useGetAllSettingsQuery();
  const [upsert, { isLoading: saving }] = useUpsertSettingMutation();
  const settings = data?.data || {};

  const GROUP_LABELS = { seo: 'SEO', contact: 'Contact', social: 'Social', ui: 'Stats & UI' };

  const handleSave = async (key, value, group = 'ui') => {
    try {
      await upsert({ key, value, group }).unwrap();
    } catch { toast.error('Save failed'); }
  };

  const tabItems = [
    ...Object.entries(SETTING_GROUPS).map(([group, fields]) => ({
      key: group,
      label: GROUP_LABELS[group],
      children: (
        <div className="neu-card p-3 sm:p-5">
          {group === 'ui' && (
            <AnnouncementBar value={settings['announcement_bar']} onSave={(key, val) => handleSave(key, val, 'ui')} saving={saving} />
          )}
          {fields.map((field) => (
            <SettingField key={field.key} setting={field} value={settings[field.key]}
              onSave={(key, val) => handleSave(key, val, group)} saving={saving} />
          ))}
        </div>
      ),
    })),
    {
      key: 'director',
      label: 'Director',
      children: <DirectorPanel settings={settings} onSave={(k, v) => handleSave(k, v, 'ui')} saving={saving} />,
    },
  ];

  return (
    <div>
      <PageHeader title="Site Settings" subtitle="Global configuration for the public website" />
      {isLoading ? <div className="neu-card p-5 animate-pulse h-64" /> : <Tabs items={tabItems} />}
    </div>
  );
}
