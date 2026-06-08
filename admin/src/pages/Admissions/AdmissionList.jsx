import { useState } from 'react';
import { Table, Select, Tag, Modal, Descriptions, Button } from 'antd';
import { Eye } from 'lucide-react';
import dayjs from 'dayjs';
import { toast } from 'react-toastify';
import { PageHeader } from '../../components/ui/PageHeader.jsx';
import { SearchInput } from '../../components/ui/SearchInput.jsx';
import { useGetAdmissionsQuery, useUpdateAdmissionStatusMutation } from '../../api/adminApi.js';

const STATUS_COLORS = { pending: 'orange', enrolled: 'green', rejected: 'red', completed: 'blue' };

export default function AdmissionList() {
  const [page, setPage]           = useState(1);
  const [search, setSearch]       = useState('');
  const [statusFilter, setStatus] = useState('');
  const [detail, setDetail]       = useState(null);

  const { data, isLoading } = useGetAdmissionsQuery({
    page, limit: 15,
    ...(search && { search }),
    ...(statusFilter && { status: statusFilter }),
  });
  const [updateStatus] = useUpdateAdmissionStatusMutation();

  const handleStatusChange = async (id, status) => {
    try {
      await updateStatus({ id, status }).unwrap();
      toast.success('Status updated');
    } catch { toast.error('Update failed'); }
  };

  const columns = [
    { title: 'Reg No',   dataIndex: 'regNo', key: 'regNo', width: 130,
      render: (v) => <span className="font-mono text-xs text-primary-600">{v}</span> },
    { title: 'Student',  dataIndex: 'studentName', key: 'name',
      render: (v, r) => (
        <div>
          <p className="font-semibold text-sm">{v}</p>
          <p className="text-xs text-gray-400">{r.email}</p>
        </div>
      )},
    { title: 'Course',   key: 'course', render: (_, r) =>
      <span className="text-sm text-gray-600">{r.courseId?.title || '—'}</span> },
    { title: 'Date',     dataIndex: 'createdAt', key: 'date', width: 100,
      render: (v) => <span className="text-xs text-gray-400">{dayjs(v).format('DD MMM YY')}</span> },
    { title: 'Status', key: 'status', width: 150,
      render: (_, r) => (
        <Select
          value={r.status}
          size="small"
          style={{ width: 120 }}
          onChange={(val) => handleStatusChange(r._id, val)}
          options={['pending','enrolled','rejected','completed'].map((s) => ({ value: s, label: s }))}
        />
      )},
    { title: '', key: 'actions', width: 50, align: 'center',
      render: (_, r) => (
        <button onClick={() => setDetail(r)} className="p-1.5 text-primary-600 hover:bg-primary-100 rounded-lg">
          <Eye size={14} />
        </button>
      )},
  ];

  return (
    <div>
      <PageHeader title="Admissions" subtitle={`${data?.pagination?.total || 0} total`} />
      <div className="flex gap-3 mb-4 flex-wrap">
        <SearchInput onSearch={setSearch} placeholder="Search name, reg no…" className="flex-1 min-w-[200px]" />
        <Select
          placeholder="All statuses"
          allowClear
          style={{ minWidth: 140 }}
          onChange={(v) => { setStatus(v || ''); setPage(1); }}
          options={['pending','enrolled','rejected','completed'].map((s) => ({ value: s, label: s }))}
        />
      </div>

      <div className="neu-card overflow-hidden">
        <Table
          dataSource={data?.data || []}
          columns={columns}
          rowKey="_id"
          loading={isLoading}
          pagination={{ current: page, pageSize: 15, total: data?.pagination?.total, onChange: setPage, size: 'small' }}
          scroll={{ x: 'max-content' }}
          size="middle"
        />
      </div>

      {/* Detail modal */}
      <Modal
        title={`Admission — ${detail?.regNo}`}
        open={!!detail}
        onCancel={() => setDetail(null)}
        footer={[<Button key="close" onClick={() => setDetail(null)}>Close</Button>]}
        width={560}
      >
        {detail && (
          <Descriptions bordered column={{ xs: 1, sm: 2 }} size="small" className="mt-4">
            <Descriptions.Item label="Name" span={2}>{detail.studentName}</Descriptions.Item>
            <Descriptions.Item label="Father">{detail.fatherName || '—'}</Descriptions.Item>
            <Descriptions.Item label="DOB">{dayjs(detail.dob).format('DD MMM YYYY')}</Descriptions.Item>
            <Descriptions.Item label="Gender">{detail.gender || '—'}</Descriptions.Item>
            <Descriptions.Item label="Phone">{detail.phone}</Descriptions.Item>
            <Descriptions.Item label="Email" span={2}>{detail.email}</Descriptions.Item>
            <Descriptions.Item label="Address" span={2}>{detail.address}, {detail.district}</Descriptions.Item>
            <Descriptions.Item label="Course" span={2}>{detail.courseId?.title || '—'}</Descriptions.Item>
            <Descriptions.Item label="Status">
              <Tag color={STATUS_COLORS[detail.status]} className="capitalize">{detail.status}</Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Reg No">{detail.regNo}</Descriptions.Item>
            {detail.remarks && <Descriptions.Item label="Remarks" span={2}>{detail.remarks}</Descriptions.Item>}
            {detail.documents?.photo?.url && (
              <Descriptions.Item label="Photo">
                <a href={detail.documents.photo.url} target="_blank" rel="noopener noreferrer" className="text-primary-600 text-xs hover:underline">View</a>
              </Descriptions.Item>
            )}
            {detail.documents?.idProof?.url && (
              <Descriptions.Item label="ID Proof">
                <a href={detail.documents.idProof.url} target="_blank" rel="noopener noreferrer" className="text-primary-600 text-xs hover:underline">View</a>
              </Descriptions.Item>
            )}
          </Descriptions>
        )}
      </Modal>
    </div>
  );
}
