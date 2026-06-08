import { useState } from 'react';
import { Table, Modal, Form, Input, InputNumber } from 'antd';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { toast } from 'react-toastify';
import { PageHeader } from '../../components/ui/PageHeader.jsx';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog.jsx';
import ImageUpload from '../../components/ui/ImageUpload.jsx';
import { buildFormData } from '../../utils/buildFormData.js';
import {
  useGetPlacementsQuery, useCreatePlacementMutation,
  useUpdatePlacementMutation, useDeletePlacementMutation,
} from '../../api/adminApi.js';

export default function PlacementManager() {
  const [page, setPage]           = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing]     = useState(null);
  const [deleteId, setDeleteId]   = useState(null);
  const [fileList, setFileList]   = useState([]);
  const [form] = Form.useForm();

  const { data, isLoading }        = useGetPlacementsQuery({ page, limit: 20 });
  const [create, { isLoading: cr }] = useCreatePlacementMutation();
  const [update, { isLoading: up }] = useUpdatePlacementMutation();
  const [remove]                    = useDeletePlacementMutation();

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

  const handleDelete = async () => {
    try { await remove(deleteId).unwrap(); toast.success('Deleted'); }
    catch { toast.error('Failed'); }
    finally { setDeleteId(null); }
  };

  const columns = [
    { title: '', dataIndex: 'photo', key: 'photo', width: 56,
      render: (photo, r) => photo?.url
        ? <img src={photo.url} alt={r.studentName} className="w-9 h-9 rounded-full object-cover" />
        : <div className="w-9 h-9 rounded-full bg-primary-800 text-white flex items-center justify-center text-xs font-bold">{r.studentName?.[0]}</div> },
    { title: 'Student',     dataIndex: 'studentName', key: 'name',
      render: (v) => <span className="font-semibold text-sm">{v}</span> },
    { title: 'Company',     dataIndex: 'company',     key: 'company' },
    { title: 'Designation', dataIndex: 'designation', key: 'designation' },
    { title: 'Batch',       dataIndex: 'batch',       key: 'batch', width: 80 },
    { title: 'Location',    dataIndex: 'location',    key: 'location' },
    { title: 'Actions', key: 'actions', width: 90, align: 'center',
      render: (_, r) => (
        <div className="flex items-center justify-center gap-2">
          <button onClick={() => openModal(r)} className="p-1.5 text-primary-600 hover:bg-primary-100 rounded-lg"><Edit2 size={14} /></button>
          <button onClick={() => setDeleteId(r._id)} className="p-1.5 text-danger hover:bg-red-50 rounded-lg"><Trash2 size={14} /></button>
        </div>
      )},
  ];

  return (
    <div>
      <PageHeader
        title="Placements"
        subtitle={`${data?.pagination?.total || 0} records`}
        action={
          <button onClick={() => openModal()}
                  className="flex items-center gap-2 px-4 py-2 bg-primary-800 text-white text-sm font-semibold rounded-neu-btn shadow-neu hover:bg-primary-900">
            <Plus size={16} /> Add Placement
          </button>
        }
      />
      <div className="neu-card overflow-hidden">
        <Table dataSource={data?.data || []} columns={columns} rowKey="_id" loading={isLoading}
               pagination={{ current: page, pageSize: 20, total: data?.pagination?.total, onChange: setPage, size: 'small' }}
               scroll={{ x: 'max-content' }} size="middle" />
      </div>
      <Modal title={editing ? 'Edit Placement' : 'Add Placement'} open={modalOpen}
             onOk={handleSave} onCancel={() => setModalOpen(false)} confirmLoading={cr || up}
             okText="Save" okButtonProps={{ style: { background: '#1E3A5F', borderColor: '#1E3A5F' } }}>
        <Form form={form} layout="vertical" className="mt-4">
          <Form.Item label="Student Photo">
            <ImageUpload fileList={fileList} onChange={setFileList} existingUrl={editing?.photo?.url} />
          </Form.Item>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
            <Form.Item name="studentName" label="Student Name" rules={[{ required: true }]}><Input /></Form.Item>
            <Form.Item name="company"     label="Company"      rules={[{ required: true }]}><Input /></Form.Item>
            <Form.Item name="designation" label="Designation"  rules={[{ required: true }]}><Input /></Form.Item>
            <Form.Item name="batch"       label="Batch Year"   rules={[{ required: true }]}>
              <InputNumber className="w-full" min={2000} max={2100} />
            </Form.Item>
            <Form.Item name="course"   label="Course"><Input /></Form.Item>
            <Form.Item name="location" label="Location"><Input /></Form.Item>
            <Form.Item name="package"  label="Package"><Input placeholder="e.g. 3.5 LPA" /></Form.Item>
          </div>
        </Form>
      </Modal>
      <ConfirmDialog open={!!deleteId} onOpenChange={(o) => !o && setDeleteId(null)}
                     title="Delete Placement" description="Remove this placement record?"
                     onConfirm={handleDelete} confirmLabel="Delete" isDanger />
    </div>
  );
}
