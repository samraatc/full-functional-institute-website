import { useState } from 'react';
import { Table, Select, Tag } from 'antd';
import dayjs from 'dayjs';
import { toast } from 'react-toastify';
import { PageHeader } from '../../components/ui/PageHeader.jsx';
import { SearchInput } from '../../components/ui/SearchInput.jsx';
import { useGetContactsQuery, useUpdateContactStatusMutation } from '../../api/adminApi.js';

const STATUS_COLORS = { new: 'orange', read: 'blue', replied: 'green' };

export default function ContactList() {
  const [page, setPage]     = useState(1);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatus] = useState('');

  const { data, isLoading } = useGetContactsQuery({
    page, limit: 20,
    ...(search && { search }),
    ...(statusFilter && { status: statusFilter }),
  });
  const [updateStatus] = useUpdateContactStatusMutation();

  const handleStatus = async (id, status) => {
    try { await updateStatus({ id, status }).unwrap(); toast.success('Status updated'); }
    catch { toast.error('Failed'); }
  };

  const columns = [
    { title: 'Name',    dataIndex: 'name', key: 'name',
      render: (v, r) => (
        <div>
          <p className="font-semibold text-sm">{v}</p>
          <p className="text-xs text-gray-400">{r.email}</p>
          {r.phone && <p className="text-xs text-gray-400">{r.phone}</p>}
        </div>
      )},
    { title: 'Subject',  dataIndex: 'subject', key: 'subject',
      render: (v) => <span className="text-sm">{v || '—'}</span> },
    { title: 'Message',  dataIndex: 'message', key: 'msg',
      render: (v) => <span className="text-xs text-gray-500 line-clamp-2">{v}</span> },
    { title: 'Date',     dataIndex: 'createdAt', key: 'date', width: 100,
      render: (v) => <span className="text-xs text-gray-400">{dayjs(v).format('DD MMM YY')}</span> },
    { title: 'Status', key: 'status', width: 130,
      render: (_, r) => (
        <Select value={r.status} size="small" style={{ width: 110 }}
                onChange={(val) => handleStatus(r._id, val)}
                options={['new','read','replied'].map((s) => ({ value: s, label: s }))} />
      )},
  ];

  return (
    <div>
      <PageHeader title="Enquiries" subtitle={`${data?.pagination?.total || 0} total`} />
      <div className="flex gap-3 mb-4 flex-wrap">
        <SearchInput onSearch={setSearch} placeholder="Search name, email…" className="flex-1 min-w-[200px]" />
        <Select placeholder="All statuses" allowClear style={{ minWidth: 130 }}
                onChange={(v) => { setStatus(v || ''); setPage(1); }}
                options={['new','read','replied'].map((s) => ({ value: s, label: s }))} />
      </div>
      <div className="neu-card overflow-hidden">
        <Table
          dataSource={data?.data || []}
          columns={columns}
          rowKey="_id"
          loading={isLoading}
          pagination={{ current: page, pageSize: 20, total: data?.pagination?.total, onChange: setPage, size: 'small' }}
          scroll={{ x: 'max-content' }}
          size="middle"
        />
      </div>
    </div>
  );
}
