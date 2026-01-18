import React, { useState, type FormEvent } from "react"

const AddTagForm = () => {
  const [tagName, setTagName] = useState<string>("")
  const [tags] = useState<string[]>(() => {
    const tags = localStorage.getItem('tags')

    return tags ? JSON.parse(tags) : []
  })
  const [errorMessage, setErrorMessage] = useState<string>("")

  const handleChangeForm = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setTagName(e.target.value)
  }

  const validateForm = (tagName: string) => {
    if (!tagName) {
      setErrorMessage("Tag name is required")

      throw Error("Tag name is required")
    } else if (IsTagRepeated(tags, tagName)) {
      setErrorMessage("This Tag is already achieved.")

      throw Error("This Tag is already achieved.")
    } else {
      setErrorMessage("")
    }
  }

  const IsTagRepeated = (tags: string[], tagName: string): boolean => {
    const transformedTag = tags.map((tag) => tag.toLocaleLowerCase())

    return transformedTag.includes(tagName.toLocaleLowerCase())
  }

  const AddTagToTodoList = (tagName: string) => {
    const tagString = localStorage.getItem('tags')
    const tags: string[] = tagString ? JSON.parse(tagString) : []

    tags.push(tagName)

    localStorage.setItem('tags', JSON.stringify(tags))
  }

  const handleSubmitAddTagForm = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    try {
      validateForm(tagName)

      AddTagToTodoList(tagName)

      setTagName("")

      window.location.reload()
    } catch (error) {
      console.error(error)

      throw Error
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmitAddTagForm}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "start",
            gap: "16px",
          }}
        >
          <label>
            Tag Name:
            <input
              type='text'
              name='tag name'
              value={tagName}
              onChange={handleChangeForm}
            />
          </label>

          {errorMessage && <span style={{ color: "red" }}>{errorMessage}</span>}

          <button type='submit'>Add Tag</button>
        </div>
      </form>

      {tags &&
        tags.map((tag) => {
          return <span>{tag}, </span>
        })}
    </div>
  )
}

export default AddTagForm
