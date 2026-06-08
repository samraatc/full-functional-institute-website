import { useState } from 'react';
import { Table, Modal, Form, Input, DatePicker, Select, Tag } from 'antd';
import { Plus, RotateCcw, Download, QrCode } from 'lucide-react';
import dayjs from 'dayjs';
import { toast } from 'react-toastify';
import { PageHeader } from '../../components/ui/PageHeader.jsx';
import { SearchInput } from '../../components/ui/SearchInput.jsx';
import {
  useGetCertificatesQuery,
  useIssueCertificateMutation,
  useRevokeCertificateMutation,
  useGetAdmissionsQuery,
} from '../../api/adminApi.js';

export default function CertList() {
  const [page, setPage]           = useState(1);
  const [search, setSearch]       = useState('');
  const [issueOpen, setIssueOpen] = useState(false);
  const [revokeId, setRevokeId]   = useState(null);
  const [revokeReason, setRevokeReason] = useState('');
  const [form] = Form.useForm();

  const { data, isLoading }      = useGetCertificatesQuery({ page, limit: 15, ...(search && { search }) });
  const [issue, { isLoading: issuing }]   = useIssueCertificateMutation();
  const [revoke, { isLoading: revoking }] = useRevokeCertificateMutation();

  // Eligible admissions for the issue dropdown (enrolled or completed only)
  const { data: admissionsData } = useGetAdmissionsQuery({ limit: 200 });
  const eligibleAdmissions = (admissionsData?.data || []).filter(
    (a) => a.status === 'enrolled' || a.status === 'completed'
  );
  const admissionOptions = eligibleAdmissions.map((a) => ({
    value: a._id,
    label: `${a.studentName} — ${a.courseId?.title || 'Course'}${a.regNo ? ` (${a.regNo})` : ''} · ${a.status}`,
  }));

  const handleIssue = async () => {
    try {
      const vals = await form.validateFields();
      const cert = await issue({ ...vals, issueDate: vals.issueDate?.toISOString() }).unwrap();
      toast.success(`Certificate issued: ${cert.data.certNo}`);
      setIssueOpen(false);
      form.resetFields();
    } catch (err) {
      if (err?.data?.message) toast.error(err.data.message);
    }
  };

  const handleRevoke = async () => {
    try {
      await revoke({ id: revokeId, revokeReason }).unwrap();
      toast.success('Certificate revoked');
    } catch { toast.error('Revoke failed'); }
    finally { setRevokeId(null); setRevokeReason(''); }
  };

  const columns = [
    { title: 'Cert No',   dataIndex: 'certNo', key: 'certNo', width: 170,
      render: (v) => <span className="font-mono text-xs text-primary-600">{v}</span> },
    { title: 'Student',   dataIndex: 'studentName', key: 'student',
      render: (v) => <span className="font-semibold text-sm">{v}</span> },
    { title: 'Course',    dataIndex: 'courseName', key: 'course',
      render: (v) => <span className="text-sm text-gray-600">{v}</span> },
    { title: 'Issue Date', dataIndex: 'issueDate', key: 'date', width: 110,
      render: (v) => <span className="text-xs text-gray-400">{dayjs(v).format('DD MMM YYYY')}</span> },
    { title: 'Grade',  dataIndex: 'grade', key: 'grade', width: 70,
      render: (v) => v || '—' },
    { title: 'Status', key: 'valid', width: 90,
      render: (_, r) => <Tag color={r.isValid ? 'green' : 'red'}>{r.isValid ? 'Valid' : 'Revoked'}</Tag> },
    { title: 'Actions', key: 'actions', width: 130, align: 'center',
      render: (_, r) => (
        <div className="flex items-center justify-center gap-2">
          {r.qrCodeUrl && (
            <a href={r.qrCodeUrl} target="_blank" rel="noopener noreferrer"
               className="p-1.5 text-primary-600 hover:bg-primary-100 rounded-lg" title="View QR">
              <QrCode size={14} />
            </a>
          )}
          {r.pdfUrl && (
            <a href={r.pdfUrl} target="_blank" rel="noopener noreferrer"
               className="p-1.5 text-primary-600 hover:bg-primary-100 rounded-lg" title="Download PDF">
              <Download size={14} />
            </a>
          )}
          {r.isValid && (
            <button onClick={() => setRevokeId(r._id)}
                    className="p-1.5 text-danger hover:bg-red-50 rounded-lg" title="Revoke">
              <RotateCcw size={14} />
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Certificates"
        subtitle={`${data?.pagination?.total || 0} issued`}
        action={
          <button
            onClick={() => setIssueOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-primary-800 text-white
                       text-sm font-semibold rounded-neu-btn shadow-neu hover:bg-primary-900"
          >
            <Plus size={16} /> Issue Certificate
          </button>
        }
      />

      <SearchInput onSearch={setSearch} placeholder="Search student…" className="max-w-xs mb-4" />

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

      {/* Issue modal */}
      <Modal
        title="Issue Certificate"
        open={issueOpen}
        onOk={handleIssue}
        onCancel={() => { setIssueOpen(false); form.resetFields(); }}
        confirmLoading={issuing}
        okText="Issue"
        okButtonProps={{ style: { background: '#1E3A5F', borderColor: '#1E3A5F' } }}
      >
        <Form form={form} layout="vertical" className="mt-4">
          <Form.Item name="admissionId" label="Admission" rules={[{ required: true, message: 'Please select an admission' }]}>
            <Select
              showSearch
              placeholder="Search a student / admission…"
              options={admissionOptions}
              optionFilterProp="label"
              filterOption={(input, option) =>
                (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
              }
              notFoundContent="No enrolled or completed admissions found"
            />
          </Form.Item>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
            <Form.Item name="grade" label="Grade">
              <Input placeholder="A / B / 85%" />
            </Form.Item>
            <Form.Item name="issueDate" label="Issue Date">
              <DatePicker className="w-full" />
            </Form.Item>
          </div>
        </Form>
        <p className="text-xs text-gray-400 mt-1">
          QR code and PDF will be auto-generated and uploaded to Cloudinary.
        </p>
      </Modal>

      {/* Revoke confirm */}
      <Modal
        title="Revoke Certificate"
        open={!!revokeId}
        onOk={handleRevoke}
        onCancel={() => { setRevokeId(null); setRevokeReason(''); }}
        confirmLoading={revoking}
        okText="Revoke"
        okButtonProps={{ danger: true }}
      >
        <p className="text-sm text-gray-600 mb-3">Provide a reason for revocation (required):</p>
        <Input.TextArea
          rows={3}
          value={revokeReason}
          onChange={(e) => setRevokeReason(e.target.value)}
          placeholder="e.g. Duplicate issuance / Student request"
        />
      </Modal>
    </div>
  );
}
