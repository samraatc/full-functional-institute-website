import { useState } from 'react';
import { Table, Tag, Switch } from 'antd';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import dayjs from 'dayjs';
import { toast } from 'react-toastify';
import { PageHeader } from '../../components/ui/PageHeader.jsx';
import { SearchInput } from '../../components/ui/SearchInput.jsx';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog.jsx';
import { useGetBlogsQuery, useTogglePublishMutation, useDeleteBlogMutation } from '../../api/adminApi.js';

export default function BlogList() {
  const navigate = useNavigate();
  const [page, setPage]     = useState(1);
  const [search, setSearch] = useState('');
  const [deleteId, setDeleteId] = useState(null);

  const { data, isLoading } = useGetBlogsQuery({ page, limit: 15, ...(search && { search }) });
  const [togglePublish] = useTogglePublishMutation();
  const [deleteBlog]    = useDeleteBlogMutation();

  const handleDelete = async () => {
    try { await deleteBlog(deleteId).unwrap(); toast.success('Blog deleted'); }
    catch { toast.error('Delete failed'); }
    finally { setDeleteId(null); }
  };

  const columns = [
    { title: 'Title',    dataIndex: 'title', key: 'title',
      render: (v) => <span className="font-semibold text-sm">{v}</span> },
    { title: 'Category', dataIndex: 'category', key: 'cat', width: 120,
      render: (v) => <Tag color="blue" className="capitalize">{v}</Tag> },
    { title: 'Date',     dataIndex: 'publishedAt', key: 'date', width: 110,
      render: (v) => <span className="text-xs text-gray-400">{v ? dayjs(v).format('DD MMM YY') : '—'}</span> },
    { title: 'Views',    dataIndex: 'viewCount', key: 'views', width: 70, align: 'center' },
    { title: 'Published', key: 'pub', width: 90, align: 'center',
      render: (_, r) => (
        <Switch checked={r.isPublished} size="small"
                onChange={() => togglePublish(r._id).unwrap().catch(() => toast.error('Failed'))} />
      )},
    { title: 'Actions', key: 'actions', width: 90, align: 'center',
      render: (_, r) => (
        <div className="flex items-center justify-center gap-2">
          <button onClick={() => navigate(`/blogs/${r._id}`)}
                  className="p-1.5 text-primary-600 hover:bg-primary-100 rounded-lg">
            <Edit2 size={14} />
          </button>
          <button onClick={() => setDeleteId(r._id)}
                  className="p-1.5 text-danger hover:bg-red-50 rounded-lg">
            <Trash2 size={14} />
          </button>
        </div>
      )},
  ];

  return (
    <div>
      <PageHeader
        title="Blog Posts"
        subtitle={`${data?.pagination?.total || 0} posts`}
        action={
          <button onClick={() => navigate('/blogs/new')}
                  className="flex items-center gap-2 px-4 py-2 bg-primary-800 text-white
                             text-sm font-semibold rounded-neu-btn shadow-neu hover:bg-primary-900">
            <Plus size={16} /> New Post
          </button>
        }
      />
      <SearchInput onSearch={setSearch} placeholder="Search posts…" className="max-w-xs mb-4" />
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
      <ConfirmDialog
        open={!!deleteId}
        onOpenChange={(o) => !o && setDeleteId(null)}
        title="Delete Blog Post"
        description="The post will be unpublished and removed from the site."
        onConfirm={handleDelete}
        confirmLabel="Delete"
        isDanger
      />
    </div>
  );
}
