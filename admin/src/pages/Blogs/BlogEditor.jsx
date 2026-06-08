import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Form, Input, Select, Switch, Spin } from 'antd';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { ArrowLeft, Save } from 'lucide-react';
import { toast } from 'react-toastify';
import { PageHeader } from '../../components/ui/PageHeader.jsx';
import ImageUpload from '../../components/ui/ImageUpload.jsx';
import { buildFormData } from '../../utils/buildFormData.js';
import { useGetBlogsQuery, useCreateBlogMutation, useUpdateBlogMutation } from '../../api/adminApi.js';

const QUILL_MODULES = {
  toolbar: [
    [{ header: [1, 2, 3, false] }],
    ['bold', 'italic', 'underline', 'strike', 'blockquote'],
    [{ list: 'ordered' }, { list: 'bullet' }],
    ['link', 'image'],
    ['clean'],
  ],
};

const slugify = (str) =>
  str.toLowerCase().trim().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '');

export default function BlogEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id && id !== 'new';

  const [form]    = Form.useForm();
  const [content, setContent] = useState('');
  const [saving,  setSaving]  = useState(false);
  const [fileList, setFileList] = useState([]);
  const [existingThumb, setExistingThumb] = useState('');

  const { data: blogsData, isLoading: loadingBlogs } = useGetBlogsQuery(
    { limit: 50 }, { skip: !isEdit }
  );
  const [create] = useCreateBlogMutation();
  const [update] = useUpdateBlogMutation();

  useEffect(() => {
    if (isEdit && blogsData?.data) {
      const blog = blogsData.data.find((b) => b._id === id);
      if (blog) {
        form.setFieldsValue({ ...blog });
        setContent(blog.content || '');
        setExistingThumb(blog.thumbnail?.url || '');
      }
    }
  }, [isEdit, blogsData, id]);

  const handleSave = async (publish = false) => {
    try {
      const vals = await form.validateFields();
      setSaving(true);
      const payload = { ...vals, content, isPublished: publish };
      const fd = buildFormData(payload, { thumbnail: fileList[0]?.originFileObj });
      if (isEdit) {
        await update({ id, body: fd }).unwrap();
        toast.success('Blog updated');
      } else {
        await create(fd).unwrap();
        toast.success('Blog created');
        navigate('/blogs');
      }
    } catch (err) {
      if (err?.data?.message) toast.error(err.data.message);
      else if (err?.data?.errors?.length) toast.error(err.data.errors[0].message);
    } finally {
      setSaving(false);
    }
  };

  if (isEdit && loadingBlogs) return <Spin className="m-auto block mt-20" />;

  return (
    <div>
      <PageHeader
        title={isEdit ? 'Edit Post' : 'New Post'}
        action={
          <div className="flex flex-wrap gap-2">
            <button onClick={() => navigate('/blogs')}
                    className="flex items-center gap-1.5 px-3 py-2 neu-btn shadow-neu-sm text-sm text-gray-600">
              <ArrowLeft size={14} /> Back
            </button>
            <button onClick={() => handleSave(false)} disabled={saving}
                    className="flex items-center gap-1.5 px-4 py-2 neu-btn shadow-neu text-sm font-medium text-primary-800 disabled:opacity-60">
              <Save size={14} /> Save Draft
            </button>
            <button onClick={() => handleSave(true)} disabled={saving}
                    className="flex items-center gap-1.5 px-4 py-2 bg-primary-800 text-white text-sm font-semibold rounded-neu-btn shadow-neu hover:bg-primary-900 disabled:opacity-60">
              {saving ? 'Saving…' : 'Publish'}
            </button>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Editor */}
        <div className="lg:col-span-2 space-y-4">
          <div className="neu-card p-3 sm:p-5">
            <Form form={form} layout="vertical">
              <Form.Item name="title" label="Title" rules={[{ required: true }]}>
                <Input
                  placeholder="Post title…"
                  className="text-lg font-bold"
                  onChange={(e) => {
                    if (!form.getFieldValue('slug')) {
                      form.setFieldValue('slug', slugify(e.target.value));
                    }
                  }}
                />
              </Form.Item>
              <Form.Item name="slug" label="Slug" rules={[{ required: true }]}>
                <Input placeholder="post-url-slug" />
              </Form.Item>
              <Form.Item name="excerpt" label="Excerpt (max 300 chars)">
                <Input.TextArea rows={2} maxLength={300} showCount />
              </Form.Item>
            </Form>
          </div>

          {/* Quill */}
          <div className="neu-card overflow-hidden">
            <ReactQuill
              value={content}
              onChange={setContent}
              modules={QUILL_MODULES}
              placeholder="Write your post content here…"
              style={{ minHeight: 400 }}
            />
          </div>
        </div>

        {/* Sidebar options */}
        <div className="space-y-4">
          <div className="neu-card p-3 sm:p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">Featured Image</p>
            <ImageUpload fileList={fileList} onChange={setFileList} existingUrl={existingThumb} />
          </div>
          <div className="neu-card p-3 sm:p-5">
            <Form form={form} layout="vertical">
              <Form.Item name="category" label="Category" rules={[{ required: true }]}>
                <Input placeholder="ms-windows, tips, placement…" />
              </Form.Item>
              <Form.Item name="tags" label="Tags (comma separated)">
                <Select mode="tags" placeholder="Add tags…" style={{ width: '100%' }} />
              </Form.Item>
            </Form>
          </div>
          <div className="neu-card p-3 sm:p-5">
            <Form form={form} layout="vertical">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">SEO Meta</p>
              <Form.Item name={['seoMeta', 'title']} label="SEO Title">
                <Input />
              </Form.Item>
              <Form.Item name={['seoMeta', 'description']} label="SEO Description">
                <Input.TextArea rows={2} />
              </Form.Item>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
}
