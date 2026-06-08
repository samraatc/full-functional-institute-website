import { useState, useEffect } from 'react';
import { Table, Modal, Form, Input, InputNumber, Select, Switch } from 'antd';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { toast } from 'react-toastify';
import { PageHeader } from '../../components/ui/PageHeader.jsx';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog.jsx';
import ImageUpload from '../../components/ui/ImageUpload.jsx';
import { buildFormData } from '../../utils/buildFormData.js';
import {
  useGetCollaborationsQuery, useCreateCollaborationMutation,
  useUpdateCollaborationMutation, useDeleteCollaborationMutation,
} from '../../api/adminApi.js';

const CATEGORIES = [
  { value: 'partner', label: 'Partner' },
  { value: 'hiring', label: 'Hiring company' },
  { value: 'university', label: 'University' },
  { value: 'certification', label: 'Certification body' },
];

export default function CollaborationManager() {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing]     = useState(null);
  const [deleteId, setDeleteId]   = useState(null);
  const [fileList, setFileList]   = useState([]);
  const [form] = Form.useForm();

  const { data, isLoading } = useGetCollaborationsQuery();
  const [create, { isLoading: cr }] = useCreateCollaborationMutation();
  const [update, { isLoading: up }] = useUpdateCollaborationMutation();
  const [remove] = useDeleteCollaborationMutation();
  const items = data?.data || [];

  useEffect(() => {
    if (modalOpen && editing) form.setFieldsValue(editing);
  }, [modalOpen, editing]);

  const openModal = (record = null) => {
    setEditing(record); setFileList([]); form.resetFields();
    if (record) form.setFieldsValue(record); else form.setFieldsValue({ category: 'partner', isActive: true });
    setModalOpen(true);
  };

  const handleSave = async () => {
    try {
      const vals = await form.validateFields();
      const fd = buildFormData(vals, { logo: fileList[0]?.originFileObj });
      if (editing) { await update({ id: editing._id, body: fd }).unwrap(); toast.success('Updated'); }
      else         { await create(fd).unwrap(); toast.success('Created'); }
      setModalOpen(false);
    } catch (err) { if (err?.data?.message) toast.error(err.data.message); }
  };

  const handleDelete = async () => {
    try { await remove(deleteId).unwrap(); toast.success('Deleted'); }
    catch { toast.error('Failed'); } finally { setDeleteId(null); }
  };

  const columns = [
    { title: 'Logo', dataIndex: 'logoUrl', key: 'logo', width: 80,
      render: (v, r) => v ? <img src={v} alt={r.name} className="h-9 max-w-[80px] object-contain" />
        : <div className="h-9 w-16 bg-gray-100 rounded flex items-center justify-center text-[10px] text-gray-400">no logo</div> },
    { title: 'Name', dataIndex: 'name', key: 'name', render: (v) => <span className="font-semibold text-sm">{v}</span> },
    { title: 'Category', dataIndex: 'category', key: 'category', width: 130, render: (v) => <span className="capitalize text-xs text-gray-500">{v}</span> },
    { title: 'Order', dataIndex: 'displayOrder', key: 'order', width: 70 },
    { title: 'Active', dataIndex: 'isActive', key: 'active', width: 80, align: 'center',
      render: (v) => <span className={`w-2.5 h-2.5 inline-block rounded-full ${v ? 'bg-success' : 'bg-gray-300'}`} /> },
    { title: 'Actions', key: 'actions', width: 90, align: 'center',
      render: (_, r) => (
        <div className="flex items-center justify-center gap-2">
          <button onClick={() => openModal(r)} className="p-1.5 text-primary-600 hover:bg-primary-100 rounded-lg"><Edit2 size={14} /></button>
          <button onClick={() => setDeleteId(r._id)} className="p-1.5 text-danger hover:bg-red-50 rounded-lg"><Trash2 size={14} /></button>
        </div>
      ) },
  ];

  return (
    <div>
      <PageHeader title="Collaborations" subtitle={`${items.length} partners`}
        action={
          <button onClick={() => openModal()} className="flex items-center gap-2 px-4 py-2 bg-primary-800 text-white text-sm font-semibold rounded-neu-btn shadow-neu hover:bg-primary-900">
            <Plus size={16} /> Add Collaboration
          </button>
        } />
      <div className="neu-card overflow-hidden">
        <Table dataSource={items} columns={columns} rowKey="_id" loading={isLoading}
               pagination={{ pageSize: 20, size: 'small' }} scroll={{ x: 'max-content' }} size="middle" />
      </div>

      <Modal title={editing ? 'Edit Collaboration' : 'Add Collaboration'} open={modalOpen}
             onOk={handleSave} onCancel={() => setModalOpen(false)} confirmLoading={cr || up}
             okText="Save" okButtonProps={{ style: { background: '#1E3A5F', borderColor: '#1E3A5F' } }}>
        <Form form={form} layout="vertical" className="mt-4">
          <Form.Item label="Logo">
            <ImageUpload fileList={fileList} onChange={setFileList} existingUrl={editing?.logoUrl} />
          </Form.Item>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
            <Form.Item name="name" label="Name" rules={[{ required: true }]}><Input /></Form.Item>
            <Form.Item name="category" label="Category"><Select options={CATEGORIES} /></Form.Item>
            <Form.Item name="website" label="Website (optional)"><Input placeholder="https://…" /></Form.Item>
            <Form.Item name="displayOrder" label="Display order"><InputNumber className="w-full" /></Form.Item>
          </div>
          <Form.Item name="description" label="Description (optional)"><Input.TextArea rows={2} /></Form.Item>
          <Form.Item name="isActive" label="Visible on website" valuePropName="checked"><Switch /></Form.Item>
        </Form>
      </Modal>

      <ConfirmDialog open={!!deleteId} onOpenChange={(o) => !o && setDeleteId(null)}
        title="Delete Collaboration" description="This permanently removes the partner." onConfirm={handleDelete} confirmLabel="Delete" isDanger />
    </div>
  );
}
