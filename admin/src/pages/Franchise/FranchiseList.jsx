import { useState } from 'react';
import { Table, Tag, Select } from 'antd';
import { CheckCircle } from 'lucide-react';
import dayjs from 'dayjs';
import { toast } from 'react-toastify';
import { PageHeader } from '../../components/ui/PageHeader.jsx';
import { SearchInput } from '../../components/ui/SearchInput.jsx';
import { useGetFranchisesQuery, useApproveFranchiseMutation } from '../../api/adminApi.js';

const STATUS_COLORS = { applied: 'orange', 'under-review': 'blue', approved: 'green', rejected: 'red' };

export default function FranchiseList() {
  const [page, setPage]   = useState(1);
  const [status, setStatus] = useState('');

  const { data, isLoading } = useGetFranchisesQuery({ page, limit: 15, ...(status && { status }) });
  const [approve, { isLoading: approving }] = useApproveFranchiseMutation();

  const handleApprove = async (id) => {
    try { await approve(id).unwrap(); toast.success('Franchise approved — centre code generated'); }
    catch (err) { toast.error(err?.data?.message || 'Approval failed'); }
  };

  const columns = [
    { title: 'Organisation', dataIndex: 'orgName', key: 'org',
      render: (v, r) => (
        <div>
          <p className="font-semibold text-sm">{v}</p>
          <p className="text-xs text-gray-400">{r.ownerName}</p>
        </div>
      )},
    { title: 'District',   dataIndex: 'district', key: 'district' },
    { title: 'State',      dataIndex: 'state',    key: 'state', width: 100 },
    { title: 'Phone',      dataIndex: 'phone',    key: 'phone', width: 130 },
    { title: 'Centre Code', dataIndex: 'centreCode', key: 'code', width: 120,
      render: (v) => v ? <span className="font-mono text-xs text-primary-600">{v}</span> : '—' },
    { title: 'Applied',    dataIndex: 'createdAt', key: 'date', width: 100,
      render: (v) => <span className="text-xs text-gray-400">{dayjs(v).format('DD MMM YY')}</span> },
    { title: 'Status', dataIndex: 'status', key: 'status', width: 120,
      render: (v) => <Tag color={STATUS_COLORS[v]} className="capitalize">{v}</Tag> },
    { title: 'Action', key: 'action', width: 100, align: 'center',
      render: (_, r) =>
        r.status === 'applied' || r.status === 'under-review' ? (
          <button
            onClick={() => handleApprove(r._id)}
            disabled={approving}
            className="flex items-center gap-1 px-2 py-1 bg-success text-white text-xs
                       rounded-lg hover:opacity-90 disabled:opacity-60"
          >
            <CheckCircle size={12} /> Approve
          </button>
        ) : null,
    },
  ];

  return (
    <div>
      <PageHeader title="Franchise Applications" subtitle={`${data?.pagination?.total || 0} total`} />
      <Select placeholder="All statuses" allowClear style={{ minWidth: 140, marginBottom: 16 }}
              onChange={(v) => { setStatus(v || ''); setPage(1); }}
              options={['applied','under-review','approved','rejected'].map((s) => ({ value: s, label: s }))} />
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
    </div>
  );
}
