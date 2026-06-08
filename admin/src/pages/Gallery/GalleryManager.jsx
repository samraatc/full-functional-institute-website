import { useState, useCallback, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import { Select, Modal, Form, Input } from 'antd';
import { Upload, Trash2, Loader, Pencil } from 'lucide-react';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import { PageHeader } from '../../components/ui/PageHeader.jsx';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog.jsx';
import { containerVariants, itemVariants } from '../../utils/motionVariants.js';
import {
  useGetGalleryQuery, useUploadImageMutation,
  useUpdateGalleryMutation, useDeleteGalleryMutation,
} from '../../api/adminApi.js';
import { GALLERY_CATEGORIES } from '../../constants.js';

export default function GalleryManager() {
  const [category, setCategory]   = useState('');
  const [uploading, setUploading] = useState(false);
  const [deleteId, setDeleteId]   = useState(null);
  const [uploadCat, setUploadCat] = useState('events');
  const [editing, setEditing]     = useState(null);
  const [form] = Form.useForm();

  const { data, isLoading } = useGetGalleryQuery({ category, limit: 60 });
  const [uploadImage] = useUploadImageMutation();
  const [updateItem, { isLoading: savingEdit }] = useUpdateGalleryMutation();
  const [deleteItem]  = useDeleteGalleryMutation();

  const onDrop = useCallback(async (files) => {
    setUploading(true);
    for (const file of files) {
      const fd = new FormData();
      fd.append('image', file);
      fd.append('category', uploadCat);
      fd.append('title', file.name.replace(/\.[^.]+$/, ''));
      fd.append('altText', file.name.replace(/\.[^.]+$/, ''));
      try { await uploadImage(fd).unwrap(); }
      catch { toast.error(`Failed to upload ${file.name}`); }
    }
    toast.success(`${files.length} image(s) uploaded — add titles & details by editing each one`);
    setUploading(false);
  }, [uploadImage, uploadCat]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.webp'] },
    maxSize: 2 * 1024 * 1024,
  });

  useEffect(() => {
    if (editing) form.setFieldsValue({
      title: editing.title, description: editing.description,
      category: editing.category, altText: editing.altText,
    });
  }, [editing]);

  const handleEditSave = async () => {
    try {
      const vals = await form.validateFields();
      await updateItem({ id: editing._id, body: vals }).unwrap();
      toast.success('Image details saved');
      setEditing(null);
    } catch (err) { if (err?.data?.message) toast.error(err.data.message); }
  };

  const handleDelete = async () => {
    try { await deleteItem(deleteId).unwrap(); toast.success('Image deleted'); }
    catch { toast.error('Delete failed'); }
    finally { setDeleteId(null); }
  };

  const images = data?.data || [];

  return (
    <div>
      <PageHeader title="Gallery" subtitle={`${images.length} images`} />

      {/* Upload zone */}
      <div className="neu-card p-3 sm:p-5 mb-4 sm:mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-3">
          <p className="text-sm font-medium text-gray-700">Upload category:</p>
          <Select value={uploadCat} onChange={setUploadCat} style={{ width: 140 }}
                  options={GALLERY_CATEGORIES.map((c) => ({ value: c, label: c }))} />
        </div>
        <div {...getRootProps()}
          className={`border-2 border-dashed rounded-neu-sm p-4 sm:p-8 text-center cursor-pointer transition-colors duration-200
                      ${isDragActive ? 'border-primary-600 bg-primary-50' : 'border-gray-300 hover:border-primary-400'}`}>
          <input {...getInputProps()} />
          {uploading ? (
            <div className="flex flex-col items-center gap-2">
              <Loader size={24} className="text-primary-600 animate-spin" />
              <p className="text-sm text-gray-500">Uploading…</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <Upload size={24} className="text-gray-400" />
              <p className="text-sm text-gray-600 font-medium">
                {isDragActive ? 'Drop images here' : 'Drag & drop images, or click to select'}
              </p>
              <p className="text-xs text-gray-400">JPEG, PNG, WebP · max 2MB · then click an image to add title & description</p>
            </div>
          )}
        </div>
      </div>

      {/* Filter */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {[{ value: '', label: 'All' }, ...GALLERY_CATEGORIES.map((c) => ({ value: c, label: c }))].map((cat) => (
          <button key={cat.value} onClick={() => setCategory(cat.value)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-all
                    ${category === cat.value ? 'bg-primary-800 text-white shadow-neu-sm' : 'neu-btn text-gray-600 shadow-neu-sm'}`}>
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="aspect-square bg-gray-200 rounded-neu-sm animate-pulse" />
          ))}
        </div>
      ) : (
        <motion.div variants={containerVariants} initial="hidden" animate="visible"
                    className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {images.map((img) => (
            <motion.div key={img._id} variants={itemVariants}
                        className="group relative rounded-neu-sm overflow-hidden shadow-neu-sm bg-white">
              <div className="relative aspect-square">
                <img src={img.imageUrl} alt={img.altText || 'Gallery'} className="w-full h-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2">
                  <button onClick={() => setEditing(img)} className="p-2 bg-primary-700 rounded-full text-white hover:bg-primary-800" title="Edit details">
                    <Pencil size={14} />
                  </button>
                  <button onClick={() => setDeleteId(img._id)} className="p-2 bg-danger rounded-full text-white hover:bg-red-700" title="Delete">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              <div className="p-2">
                <p className="text-xs font-semibold text-primary-800 truncate">{img.title || 'Untitled'}</p>
                <p className="text-[10px] text-gray-400 capitalize">{img.category}{img.description ? ' · has details' : ''}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Edit modal */}
      <Modal title="Edit image details" open={!!editing} onOk={handleEditSave}
             onCancel={() => setEditing(null)} confirmLoading={savingEdit} okText="Save"
             okButtonProps={{ style: { background: '#1E3A5F', borderColor: '#1E3A5F' } }}>
        {editing && (
          <div className="mt-4">
            <img src={editing.imageUrl} alt="" className="w-full h-40 object-cover rounded-md mb-4" />
            <Form form={form} layout="vertical">
              <Form.Item name="title" label="Title" rules={[{ required: true, message: 'Add a title' }]}>
                <Input placeholder="e.g. Annual Tech Fest 2026" />
              </Form.Item>
              <Form.Item name="category" label="Category">
                <Select options={GALLERY_CATEGORIES.map((c) => ({ value: c, label: c }))} />
              </Form.Item>
              <Form.Item name="description" label="Description / Content">
                <Input.TextArea rows={4} maxLength={800} showCount placeholder="Describe what this photo shows…" />
              </Form.Item>
              <Form.Item name="altText" label="Alt text (accessibility)">
                <Input placeholder="Short description for screen readers" />
              </Form.Item>
            </Form>
          </div>
        )}
      </Modal>

      <ConfirmDialog open={!!deleteId} onOpenChange={(o) => !o && setDeleteId(null)}
        title="Delete Image" description="The image will be removed from the gallery."
        onConfirm={handleDelete} confirmLabel="Delete" isDanger />
    </div>
  );
}
