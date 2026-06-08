import { useState } from 'react';
import { Modal, Form, Input, InputNumber, Switch } from 'antd';
import { Plus, Edit2, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { PageHeader } from '../../components/ui/PageHeader.jsx';
import ImageUpload from '../../components/ui/ImageUpload.jsx';
import { buildFormData } from '../../utils/buildFormData.js';
import { containerVariants, itemVariants } from '../../utils/motionVariants.js';
import { useGetTestimonialsQuery, useCreateTestimonialMutation, useUpdateTestimonialMutation } from '../../api/adminApi.js';

export default function TestimonialManager() {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing]     = useState(null);
  const [fileList, setFileList]   = useState([]);
  const [form] = Form.useForm();

  const { data, isLoading }           = useGetTestimonialsQuery();
  const [create, { isLoading: cr }]   = useCreateTestimonialMutation();
  const [update, { isLoading: up }]   = useUpdateTestimonialMutation();

  const testimonials = data?.data || [];

  const openModal = (record = null) => {
    setEditing(record);
    setFileList([]);
    form.resetFields();
    if (record) form.setFieldsValue(record);
    setModalOpen(true);
  };

  const handleSave = async () => {
    try {
      const vals = await form.validateFields();
      const fd = buildFormData(vals, { photo: fileList[0]?.originFileObj });
      if (editing) { await update({ id: editing._id, body: fd }).unwrap(); toast.success('Updated'); }
      else         { await create(fd).unwrap(); toast.success('Created'); }
      setModalOpen(false);
    } catch (err) { if (err?.data?.message) toast.error(err.data.message); }
  };

  return (
    <div>
      <PageHeader
        title="Testimonials"
        subtitle={`${testimonials.length} total`}
        action={
          <button onClick={() => openModal()}
                  className="flex items-center gap-2 px-4 py-2 bg-primary-800 text-white text-sm font-semibold rounded-neu-btn shadow-neu hover:bg-primary-900">
            <Plus size={16} /> Add
          </button>
        }
      />
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, i) => <div key={i} className="neu-card p-5 h-36 animate-pulse" />)}
        </div>
      ) : (
        <motion.div variants={containerVariants} initial="hidden" animate="visible"
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {testimonials.map((t) => (
            <motion.div key={t._id} variants={itemVariants} className="neu-card p-5">
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={12} className={i < t.rating ? 'fill-warning text-warning' : 'text-gray-300'} />
                  ))}
                </div>
                <div className="flex items-center gap-1">
                  <span className={`w-2 h-2 rounded-full ${t.isActive ? 'bg-success' : 'bg-gray-300'}`} />
                  <button onClick={() => openModal(t)} className="p-1 text-primary-600 hover:bg-primary-100 rounded"><Edit2 size={12} /></button>
                </div>
              </div>
              <div className="flex items-center gap-3 mb-2">
                {t.photo?.url
                  ? <img src={t.photo.url} alt={t.studentName} className="w-10 h-10 rounded-full object-cover" />
                  : <div className="w-10 h-10 rounded-full bg-primary-800 text-white flex items-center justify-center text-sm font-bold">{t.studentName?.[0]}</div>}
                <div>
                  <p className="text-sm font-bold text-primary-800 leading-tight">{t.studentName}</p>
                  <p className="text-xs text-gray-400">{t.courseName}</p>
                </div>
              </div>
              <p className="text-xs text-gray-600 line-clamp-3">&ldquo;{t.comment}&rdquo;</p>
            </motion.div>
          ))}
        </motion.div>
      )}

      <Modal title={editing ? 'Edit Testimonial' : 'Add Testimonial'} open={modalOpen}
             onOk={handleSave} onCancel={() => setModalOpen(false)} confirmLoading={cr || up}
             okText="Save" okButtonProps={{ style: { background: '#1E3A5F', borderColor: '#1E3A5F' } }}>
        <Form form={form} layout="vertical" className="mt-4">
          <Form.Item label="Profile Photo">
            <ImageUpload fileList={fileList} onChange={setFileList} existingUrl={editing?.photo?.url} />
          </Form.Item>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
            <Form.Item name="studentName" label="Student Name" rules={[{ required: true }]}><Input /></Form.Item>
            <Form.Item name="courseName"  label="Course Name"  rules={[{ required: true }]}><Input /></Form.Item>
            <Form.Item name="rating" label="Rating (1-5)" rules={[{ required: true }]}>
              <InputNumber className="w-full" min={1} max={5} />
            </Form.Item>
            <Form.Item name="displayOrder" label="Display Order"><InputNumber className="w-full" /></Form.Item>
          </div>
          <Form.Item name="comment" label="Comment" rules={[{ required: true }]}>
            <Input.TextArea rows={3} maxLength={500} showCount />
          </Form.Item>
          <Form.Item name="isActive" label="Visible on website" valuePropName="checked">
            <Switch />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
