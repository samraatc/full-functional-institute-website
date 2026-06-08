import { useState } from 'react';
import { Modal, Form, Input, Select, Switch, Tag } from 'antd';
import { Plus, Edit2, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { PageHeader } from '../../components/ui/PageHeader.jsx';
import { containerVariants, itemVariants } from '../../utils/motionVariants.js';
import { useGetAllCareersQuery, useCreateCareerMutation, useUpdateCareerMutation } from '../../api/adminApi.js';

const TYPE_COLORS = { 'full-time': 'green', 'part-time': 'blue', 'contract': 'orange', 'intern': 'purple' };

export default function CareerManager() {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing]     = useState(null);
  const [form] = Form.useForm();

  const { data, isLoading }         = useGetAllCareersQuery();
  const [create, { isLoading: cr }] = useCreateCareerMutation();
  const [update, { isLoading: up }] = useUpdateCareerMutation();

  const careers = data?.data || [];

  const openModal = (record = null) => {
    setEditing(record);
    form.resetFields();
    if (record) form.setFieldsValue(record);
    setModalOpen(true);
  };

  const handleSave = async () => {
    try {
      const vals = await form.validateFields();
      if (editing) { await update({ id: editing._id, ...vals }).unwrap(); toast.success('Updated'); }
      else         { await create(vals).unwrap(); toast.success('Job posting created'); }
      setModalOpen(false);
    } catch (err) { if (err?.data?.message) toast.error(err.data.message); }
  };

  return (
    <div>
      <PageHeader
        title="Career Postings"
        subtitle={`${careers.length} positions`}
        action={
          <button onClick={() => openModal()}
                  className="flex items-center gap-2 px-4 py-2 bg-primary-800 text-white text-sm font-semibold rounded-neu-btn shadow-neu hover:bg-primary-900">
            <Plus size={16} /> Add Position
          </button>
        }
      />
      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => <div key={i} className="neu-card p-5 h-24 animate-pulse" />)}
        </div>
      ) : (
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-3">
          {careers.map((c) => (
            <motion.div key={c._id} variants={itemVariants} className="neu-card p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <h3 className="font-bold text-primary-800">{c.title}</h3>
                    <Tag color={TYPE_COLORS[c.type]} className="capitalize text-xs">{c.type}</Tag>
                    {!c.isActive && <Tag color="red">Closed</Tag>}
                  </div>
                  <p className="text-xs text-gray-500">{c.location} · {c.experience || 'Any experience'}</p>
                  <p className="text-sm text-gray-600 mt-1 line-clamp-2">{c.description}</p>
                  <div className="flex items-center gap-1 mt-2 text-xs text-gray-400">
                    <Users size={11} /> {c.applications?.length || 0} applicants
                  </div>
                </div>
                <button onClick={() => openModal(c)} className="p-1.5 text-primary-600 hover:bg-primary-100 rounded-lg flex-shrink-0">
                  <Edit2 size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      <Modal title={editing ? 'Edit Position' : 'New Position'} open={modalOpen}
             onOk={handleSave} onCancel={() => setModalOpen(false)} confirmLoading={cr || up}
             okText="Save" okButtonProps={{ style: { background: '#1E3A5F', borderColor: '#1E3A5F' } }} width={580}>
        <Form form={form} layout="vertical" className="mt-4">
          <Form.Item name="title" label="Job Title" rules={[{ required: true }]}><Input /></Form.Item>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
            <Form.Item name="type" label="Type" rules={[{ required: true }]}>
              <Select options={['full-time','part-time','contract','intern'].map((t) => ({ value: t, label: t }))} />
            </Form.Item>
            <Form.Item name="location" label="Location"><Input placeholder="Jehanabad, Bihar" /></Form.Item>
            <Form.Item name="experience" label="Experience"><Input placeholder="1-2 years" /></Form.Item>
            <Form.Item name="salary" label="Salary (optional)"><Input placeholder="₹15,000/month" /></Form.Item>
          </div>
          <Form.Item name="description" label="Description" rules={[{ required: true }]}>
            <Input.TextArea rows={4} />
          </Form.Item>
          <Form.Item name="isActive" label="Active (accepting applications)" valuePropName="checked" initialValue={true}>
            <Switch />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
