import { useState } from 'react'
import { useProjects, createProject, updateProject, deleteProject } from '../../hooks/useProjects'
import { Modal } from '../../components/ui/Modal'
import { ConfirmDialog } from '../../components/ui/ConfirmDialog'
import { Button } from '../../components/ui/Button'
import { Spinner } from '../../components/ui/Spinner'


const emptyProject = {
  title: '',
  description: '',
  tech_stack: [],
  live_url: '',
  github_url: '',
  image_url: '',
  featured: false,
  order: 0,
}

function ProjectForm({ project, onSubmit, onCancel, saving }) {
  const [form, setForm] = useState({ ...project })
  const [tagInput, setTagInput] = useState('')

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  function addTag() {
    const tag = tagInput.trim()
    if (tag && !form.tech_stack.includes(tag)) {
      setForm((prev) => ({ ...prev, tech_stack: [...prev.tech_stack, tag] }))
    }
    setTagInput('')
  }

  function removeTag(tag) {
    setForm((prev) => ({
      ...prev,
      tech_stack: prev.tech_stack.filter((t) => t !== tag),
    }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    onSubmit(form)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-label-mono text-on-surface mb-1">Title</label>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          className="w-full px-3 py-2 bg-surface rounded-lg border border-outline-variant text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/30"
          required
        />
      </div>
      <div>
        <label className="block text-label-mono text-on-surface mb-1">Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={3}
          className="w-full px-3 py-2 bg-surface rounded-lg border border-outline-variant text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/30 resize-y"
          required
        />
      </div>
      <div>
        <label className="block text-label-mono text-on-surface mb-1">Tech Stack</label>
        <div className="flex items-center gap-2 mb-2">
          <input
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                addTag()
              }
            }}
            placeholder="Type a tag and press Enter"
            className="flex-1 px-3 py-2 bg-surface rounded-lg border border-outline-variant text-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
          <Button type="button" variant="ghost" size="sm" onClick={addTag}>
            Add
          </Button>
        </div>
        {form.tech_stack.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {form.tech_stack.map((tag) => (
              <span key={tag} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-mono text-caption">
                {tag}
                <button type="button" onClick={() => removeTag(tag)} className="hover:text-error" aria-label={`Remove ${tag}`}>
                  <span className="material-symbols-outlined text-[14px]">close</span>
                </button>
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-label-mono text-on-surface mb-1">Live URL</label>
          <input
            name="live_url"
            value={form.live_url}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-surface rounded-lg border border-outline-variant text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
        <div>
          <label className="block text-label-mono text-on-surface mb-1">GitHub URL</label>
          <input
            name="github_url"
            value={form.github_url}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-surface rounded-lg border border-outline-variant text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
      </div>
      <div>
        <label className="block text-label-mono text-on-surface mb-1">Image URL</label>
        <input
          name="image_url"
          value={form.image_url}
          onChange={handleChange}
          className="w-full px-3 py-2 bg-surface rounded-lg border border-outline-variant text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/30"
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            name="featured"
            id="featured"
            checked={form.featured}
            onChange={handleChange}
            className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary"
          />
          <label htmlFor="featured" className="text-body-md text-on-surface">Featured</label>
        </div>
        <div>
          <label className="block text-label-mono text-on-surface mb-1">Order</label>
          <input
            type="number"
            name="order"
            value={form.order}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-surface rounded-lg border border-outline-variant text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
      </div>
      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="ghost" onClick={onCancel} disabled={saving}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" loading={saving}>
          {project.id ? 'Update' : 'Create'}
        </Button>
      </div>
    </form>
  )
}

export function ProjectsAdmin() {
  const { projects, loading, error, refetch } = useProjects()
  const [modalOpen, setModalOpen] = useState(false)
  const [editingProject, setEditingProject] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)

  function openCreate() {
    setEditingProject(emptyProject)
    setModalOpen(true)
  }

  function openEdit(project) {
    setEditingProject({ ...project })
    setModalOpen(true)
  }

  function closeModal() {
    setModalOpen(false)
    setEditingProject(null)
  }

  async function handleSave(formData) {
    setSaving(true)
    try {
      if (formData.id) {
        await updateProject(formData.id, formData)
      } else {
        await createProject(formData)
      }
      closeModal()
      refetch()
    } catch (err) {
      alert(err.message)
    }
    setSaving(false)
  }

  async function handleDelete() {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await deleteProject(deleteTarget.id)
      setDeleteTarget(null)
      refetch()
    } catch (err) {
      alert(err.message)
    }
    setDeleting(false)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-4 rounded bg-error/5 border border-error/20 text-error text-body-md">
        Failed to load projects: {error}
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-headline-lg text-on-surface mb-1">Projects</h1>
          <p className="text-body-md text-on-surface-variant">{projects.length} projects</p>
        </div>
        <Button variant="primary" onClick={openCreate}>
          <span className="material-symbols-outlined text-[18px]">add</span>
          New Project
        </Button>
      </div>

      {projects.length === 0 ? (
        <div className="text-center py-16">
          <span className="material-symbols-outlined text-5xl text-on-surface-variant/40 mb-3">folder</span>
          <p className="text-body-md text-on-surface-variant mb-4">No projects yet.</p>
          <Button variant="primary" onClick={openCreate}>Create your first project</Button>
        </div>
      ) : (
        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/50 overflow-hidden">
          <div className="hidden md:grid grid-cols-[auto_1fr_auto_auto] gap-4 px-5 py-3 bg-surface-container text-caption text-on-surface-variant uppercase tracking-wider border-b border-outline-variant/50">
            <span className="w-12">Order</span>
            <span>Title</span>
            <span>Featured</span>
            <span>Actions</span>
          </div>
          {projects.map((project) => (
            <div
              key={project.id}
              className="grid grid-cols-1 md:grid-cols-[auto_1fr_auto_auto] gap-2 md:gap-4 px-5 py-4 border-b border-outline-variant/30 last:border-b-0 hover:bg-surface-container-low transition-colors items-center"
            >
              <span className="text-caption text-on-surface-variant font-mono md:text-center">{project.order}</span>
              <span className="text-body-md text-on-surface font-medium">{project.title}</span>
              <span className={`text-caption ${project.featured ? 'text-primary' : 'text-on-surface-variant'}`}>
                {project.featured ? 'Featured' : '—'}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => openEdit(project)}
                  className="p-1 rounded hover:bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors"
                  aria-label="Edit project"
                >
                  <span className="material-symbols-outlined text-[18px]">edit</span>
                </button>
                <button
                  onClick={() => setDeleteTarget(project)}
                  className="p-1 rounded hover:bg-surface-container text-on-surface-variant hover:text-error transition-colors"
                  aria-label="Delete project"
                >
                  <span className="material-symbols-outlined text-[18px]">delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={modalOpen}
        onClose={closeModal}
        title={editingProject?.id ? 'Edit Project' : 'New Project'}
      >
        {editingProject && (
          <ProjectForm
            project={editingProject}
            onSubmit={handleSave}
            onCancel={closeModal}
            saving={saving}
          />
        )}
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete project"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? This action cannot be undone.`}
        isLoading={deleting}
      />
    </div>
  )
}
