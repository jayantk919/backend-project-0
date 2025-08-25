import React, { useRef } from "react";
import "../styles/post-form.css";
import { useState } from "react";
import axios from 'axios'
import { useNavigate } from "react-router-dom";

export default function PostForm() {
  const fileInputRef = useRef(null);

  // Placeholder: will handle file logic in future
  const handleDropZoneClick = () => {
    fileInputRef.current?.click();
  };

  const navigate = useNavigate()

  const [file, setFile] = useState(null)
  const [caption, setCaption] = useState('')

  const formHandler = async (e)=>{
    e.preventDefault()

    const form = new FormData()

    form.append('image', file)
    form.append('caption', caption)

    await axios.post('http://localhost:3000/api/posts', form)

    navigate('/posts')
    }






  return (
    <section className="post-card" aria-label="Create Post">
      <h2 className="post-card__heading">Create Post</h2>
      <form className="post-form" autoComplete="off" onSubmit={formHandler} >
        <fieldset className="post-form__fieldset">
          <legend className="visually-hidden">Post Fields</legend>

          {/* Image Upload Field */}
          <div className="post-form__field">
            <label htmlFor="post-image" className="post-form__label">Image</label>
            <div
              className="post-form__dropzone"
              tabIndex={0}
              role="button"
              aria-label="Tap to upload or drag and drop image"
              onClick={handleDropZoneClick}
              onKeyDown={e => (e.key === "Enter" || e.key === " ") && handleDropZoneClick()}
            >
              <input
                id="post-image"
                name="image"
                type="file"
                accept="image/*"
                className="visually-hidden"
                ref={fileInputRef}
                tabIndex={-1}
                aria-describedby="image-help image-error"
                onChange={(e)=> setFile(e.target.files?.[0])}
              />
              <span className="post-form__dropzone-icon" aria-hidden="true">
                {/* Inline SVG icon */}
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="6" y="14" width="20" height="12" rx="3" fill="#242428"/>
                  <path d="M16 6v14" stroke="#4f8cff" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M10 12l6-6 6 6" stroke="#4f8cff" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </span>
              <span className="post-form__dropzone-text">
                Tap to upload or drag & drop
              </span>
              <p className="field-help" id="image-help">PNG, JPG, WEBP • up to 5MB</p>
              <p className="field-error" id="image-error" role="alert" aria-live="polite" hidden>
                {/* dynamic in future */}
              </p>
            </div>
          </div>

          {/* Caption Field */}
          <div className="post-form__field">
            <label htmlFor="post-caption" className="post-form__label">Caption</label>
            <textarea
              id="post-caption"
              name="caption"
              className="post-form__textarea"
              rows={3}
              maxLength={2200}
              placeholder="Write a caption…"
              aria-describedby="caption-help caption-error"
              onChange={(e)=>setCaption(e.target.value)}
            />
            <div className="post-form__caption-meta">
              <span className="post-form__counter" id="caption-help">0 / 2,200</span>
              <p className="field-error" id="caption-error" role="alert" aria-live="polite" hidden>
                {/* dynamic in future */}
              </p>
            </div>
          </div>

          {/* Preview Box */}
          <div className="post-form__preview" aria-label="Image preview" tabIndex={0}>
            <span className="post-form__preview-icon" aria-hidden="true">
              {/* Inline SVG placeholder */}
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="6" y="10" width="28" height="20" rx="4" fill="#242428"/>
                <circle cx="16" cy="20" r="4" fill="#4f8cff"/>
                <path d="M12 26l6-6 6 6 4-4 4 4" stroke="#a5a6ab" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </span>
            <span className="post-form__preview-text">No image selected</span>
          </div>
        </fieldset>

        {/* Footer Buttons */}
        <div className="post-form__footer">
          <button type="reset" className="btn btn-ghost" tabIndex={0}>
            Reset
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            tabIndex={0}
          >
            Post
          </button>
        </div>
      </form>
      <p className="post-form__guidelines" aria-live="polite">
        By posting, you agree to our community guidelines.
      </p>
    </section>
  );
}

// Future: Add prop-types, error logic, upload logic, etc.
