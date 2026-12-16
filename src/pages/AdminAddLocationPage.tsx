
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

const initialFormData = {
  name: '',
  slug: '',
  county: '',
  province: '',
  category: '',
  description: '',
  history: '',
  image: '',
  imageAlt: '',
  latitude: '',
  longitude: ''
}

const DRAFT_KEY = 'dark-ireland-location-draft'

function AdminAddLocationPage() {
  const navigate = useNavigate()

  // Restore previously saved form data
  const [formData, setFormData] = useState(() => {
    const savedDraft = sessionStorage.getItem(DRAFT_KEY)

    if (savedDraft) {
      try {
        return {
          ...initialFormData,
          ...JSON.parse(savedDraft)
        }
      } catch {
        return initialFormData
      }
    }

    return initialFormData
  })

  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Automatically save form data whenever it changes
  useEffect(() => {
    sessionStorage.setItem(
      DRAFT_KEY,
      JSON.stringify(formData)
    )
  }, [formData])

  // Generate a URL-friendly slug from the location name
  function generateSlug(name: string) {
    return name
      .toLowerCase()
      .trim()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
  }

  // Update form values
  function handleChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
      ...(name === 'name' ? { slug: generateSlug(value) } : {})
    }))

    setError('')
  }

  // Submit the new location to Supabase
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    setSubmitting(true)
    setError('')
    setSuccess('')

    const { error: insertError } = await supabase
      .from('locations')
      .insert({
        name: formData.name.trim(),
        slug: formData.slug.trim(),
        county: formData.county.trim(),
        province: formData.province,
        category: formData.category,
        description: formData.description.trim(),
        history: formData.history.trim(),
        image: formData.image.trim() || null,
        image_alt: formData.imageAlt.trim() || null,
        latitude: Number(formData.latitude),
        longitude: Number(formData.longitude)
      })

    if (insertError) {
      setError(insertError.message)
      setSubmitting(false)
      return
    }

    // Clear the saved draft after successful submission
    sessionStorage.removeItem(DRAFT_KEY)

    setSuccess('Location added successfully!')
    setSubmitting(false)

    navigate('/admin/locations')
  }

  return (
    <main className="admin-add-location">

      <header className="admin-page-header">
        <div>
          <h1>Add New Location</h1>
          <p>Add a new destination to Dark Ireland.</p>
        </div>

        <Link to="/admin/locations" className="admin-back-link">
          Back to Locations
        </Link>
      </header>

      <form onSubmit={handleSubmit} className="admin-location-form">

        <div className="form-group">
          <label htmlFor="name">Location Name</label>
          <input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="slug">URL Slug</label>
          <input
            id="slug"
            name="slug"
            value={formData.slug}
            onChange={handleChange}
            required
          />
          <small>Generated automatically, but can be edited.</small>
        </div>

        <div className="form-group">
          <label htmlFor="county">County</label>
          <input
            id="county"
            name="county"
            value={formData.county}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="province">Province</label>
          <select
            id="province"
            name="province"
            value={formData.province}
            onChange={handleChange}
            required
          >
            <option value="">Select province</option>
            <option value="Ulster">Ulster</option>
            <option value="Munster">Munster</option>
            <option value="Leinster">Leinster</option>
            <option value="Connacht">Connacht</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select category</option>
            <option value="Haunted History">Haunted History</option>
            <option value="Occult Folklore">Occult Folklore</option>
            <option value="Dark History">Dark History</option>
            <option value="Ancient Mysteries">Ancient Mysteries</option>
            <option value="Mythology & Folklore">Mythology & Folklore</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="description">Short Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="history">Historical Background</label>
          <textarea
            id="history"
            name="history"
            value={formData.history}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="image">Image URL</label>
          <input
            id="image"
            name="image"
            type="url"
            value={formData.image}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="imageAlt">Image Description</label>
          <input
            id="imageAlt"
            name="imageAlt"
            value={formData.imageAlt}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="latitude">Latitude</label>
          <input
            id="latitude"
            name="latitude"
            type="number"
            step="any"
            value={formData.latitude}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="longitude">Longitude</label>
          <input
            id="longitude"
            name="longitude"
            type="number"
            step="any"
            value={formData.longitude}
            onChange={handleChange}
            required
          />
        </div>

        {error && (
          <p className="login-error" role="alert">
            {error}
          </p>
        )}

        {success && <p>{success}</p>}

        <button type="submit" disabled={submitting}>
          {submitting ? 'Adding location...' : 'Add Location'}
        </button>

      </form>

    </main>
  )
}

export default AdminAddLocationPage
