import { useState } from 'react';
import { Table, Tag, Switch, Modal, Form, Input, InputNumber, Select } from 'antd';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { PageHeader } from '../../components/ui/PageHeader.jsx';
import { SearchInput } from '../../components/ui/SearchInput.jsx';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog.jsx';
import ImageUpload from '../../components/ui/ImageUpload.jsx';
import { buildFormData } from '../../utils/buildFormData.js';
import {
  useGetCoursesQuery, useCreateCourseMutation,
  useUpdateCourseMutation, useToggleCourseMutation, useDeleteCourseMutation,
} from '../../api/adminApi.js';

const CATEGORY_COLORS = { computer: 'blue', university: 'green', vocational: 'orange' };

export default function CourseList() {
  const [page, setPage]           = useState(1);
  const [search, setSearch]       = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing]     = useState(null);
  const [deleteId, setDeleteId]   = useState(null);
  const [fileList, setFileList]   = useState([]);
  const [form] = Form.useForm();

  const { data, isLoading } = useGetCoursesQuery({ page, limit: 15, ...(search && { search }) });
  const [create, { isLoading: creating }] = useCreateCourseMutation();
  const [update, { isLoading: updating }] = useUpdateCourseMutation();
  const [toggle]  = useToggleCourseMutation();
  const [remove]  = useDeleteCourseMutation();

  const openModal = (record = null) => {
    setEditing(record);
    setFileList([]);
    form.resetFields();
    if (record) {
      form.setFieldsValue({ ...record, feesLumpsum: record.fees?.lumpsum,
        feesInstalment: record.fees?.instalment });
    }
    setModalOpen(true);
  };

  const handleSave = async () => {
    try {
      const vals = await form.validateFields();
      const { feesLumpsum, feesInstalment, ...rest } = vals;
      const payload = { ...rest, fees: { lumpsum: feesLumpsum, instalment: feesInstalment || '' } };
      const fd = buildFormData(payload, { thumbnail: fileList[0]?.originFileObj });
      if (editing) {
        await update({ id: editing._id, body: fd }).unwrap();
        toast.success('Course updated');
      } else {
        await create(fd).unwrap();
        toast.success('Course created');
      }
      setModalOpen(false);
    } catch (err) {
      if (err?.data?.message) toast.error(err.data.message);
      else if (err?.data?.errors?.length) toast.error(err.data.errors[0].message);
    }
  };

  const handleToggle = async (id) => {
    try { await toggle(id).unwrap(); }
    catch { toast.error('Failed to toggle'); }
  };

  const handleDelete = async () => {
    try { await remove(deleteId).unwrap(); toast.success('Course deleted'); }
    catch { toast.error('Failed to delete'); }
    finally { setDeleteId(null); }
  };

  const columns = [
    { title: '', dataIndex: 'thumbnail', key: 'thumb', width: 56,
      render: (v, r) => v
        ? <img src={v} alt={r.title} className="w-10 h-8 rounded object-cover" />
        : <div className="w-10 h-8 rounded bg-primary-100 flex items-center justify-center text-[10px] text-primary-600 font-mono">{r.code}</div> },
    { title: 'Code',     dataIndex: 'code',     key: 'code',     width: 80,
      render: (v) => <span className="font-mono text-xs text-primary-600">{v}</span> },
    { title: 'Title',    dataIndex: 'title',    key: 'title',    render: (v) => <span className="font-semibold text-sm">{v}</span> },
    { title: 'Category', dataIndex: 'category', key: 'category', width: 120,
      render: (v) => <Tag color={CATEGORY_COLORS[v]} className="capitalize">{v}</Tag> },
    { title: 'Duration', dataIndex: 'duration', key: 'duration', width: 110 },
    { title: 'Fee (₹)',  key: 'fee', width: 100,
      render: (_, r) => `₹${r.fees?.lumpsum?.toLocaleString('en-IN') || '—'}` },
    { title: 'Active', key: 'active', width: 80, align: 'center',
      render: (_, r) => <Switch checked={r.isActive} size="small" onChange={() => handleToggle(r._id)} /> },
    { title: 'Actions', key: 'actions', width: 100, align: 'center',
      render: (_, r) => (
        <div className="flex items-center justify-center gap-2">
          <button onClick={() => openModal(r)} className="p-1.5 text-primary-600 hover:bg-primary-100 rounded-lg" aria-label="Edit">
            <Edit2 size={14} />
          </button>
          <button onClick={() => setDeleteId(r._id)} className="p-1.5 text-danger hover:bg-red-50 rounded-lg" aria-label="Delete">
            <Trash2 size={14} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Courses"
        subtitle={`${data?.pagination?.total || 0} total`}
        action={
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => openModal()}
            className="flex items-center gap-2 px-4 py-2 bg-primary-800 text-white
                       text-sm font-semibold rounded-neu-btn shadow-neu hover:bg-primary-900"
          >
            <Plus size={16} /> Add Course
          </motion.button>
        }
      />

      <SearchInput onSearch={setSearch} placeholder="Search courses…" className="max-w-xs mb-4" />

      <div className="neu-card overflow-hidden">
        <Table
          dataSource={data?.data || []}
          columns={columns}
          rowKey="_id"
          loading={isLoading}
          pagination={{
            current: page, pageSize: 15, total: data?.pagination?.total || 0,
            onChange: setPage, showSizeChanger: false, size: 'small',
          }}
          scroll={{ x: 'max-content' }}
          size="middle"
        />
      </div>

      {/* Add/Edit Modal */}
      <Modal
        title={editing ? 'Edit Course' : 'Add Course'}
        open={modalOpen}
        onOk={handleSave}
        onCancel={() => setModalOpen(false)}
        confirmLoading={creating || updating}
        okText="Save"
        okButtonProps={{ style: { background: '#1E3A5F', borderColor: '#1E3A5F' } }}
        width={600}
      >
        <Form form={form} layout="vertical" className="mt-4">
          <Form.Item label="Course Image">
            <ImageUpload fileList={fileList} onChange={setFileList} existingUrl={editing?.thumbnail} />
          </Form.Item>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
            <Form.Item name="title" label="Title" rules={[{ required: true }]} className="sm:col-span-2">
              <Input />
            </Form.Item>
            <Form.Item name="slug" label="Slug" rules={[{ required: true }]}>
              <Input placeholder="diploma-computer-application" />
            </Form.Item>
            <Form.Item name="code" label="Code" rules={[{ required: true }]}>
              <Input placeholder="LT01" />
            </Form.Item>
            <Form.Item name="category" label="Category" rules={[{ required: true }]}>
              <Select options={[
                { value: 'computer',   label: 'Computer' },
                { value: 'university', label: 'University' },
                { value: 'vocational', label: 'Vocational' },
              ]} />
            </Form.Item>
            <Form.Item name="duration" label="Duration" rules={[{ required: true }]}>
              <Input placeholder="6 Months" />
            </Form.Item>
            <Form.Item name="durationMonths" label="Duration (months)" rules={[{ required: true }]}>
              <InputNumber className="w-full" min={1} />
            </Form.Item>
            <Form.Item name="feesLumpsum" label="Fee (₹ Lumpsum)" rules={[{ required: true }]}>
              <InputNumber className="w-full" min={0} />
            </Form.Item>
            <Form.Item name="feesInstalment" label="Instalment (optional)">
              <Input placeholder="2200+250" />
            </Form.Item>
            <Form.Item name="eligibility" label="Eligibility" className="sm:col-span-2">
              <Input placeholder="10th pass" />
            </Form.Item>
            <Form.Item name="description" label="Description" className="sm:col-span-2">
              <Input.TextArea rows={3} />
            </Form.Item>
          </div>
        </Form>
      </Modal>

      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={(o) => !o && setDeleteId(null)}
        title="Delete Course"
        description="This will deactivate the course. Students already enrolled won't be affected."
        onConfirm={handleDelete}
        confirmLabel="Delete"
        isDanger
      />
    </div>
  );
}
