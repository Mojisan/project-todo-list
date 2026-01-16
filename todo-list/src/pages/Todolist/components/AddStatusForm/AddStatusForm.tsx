import React, { useState, type FormEvent } from "react"

const AddStatusForm = () => {
  const [statusName, setStatusName] = useState<string>("")
  const [statuses] = useState<string[]>(() => {
    const statuses = localStorage.getItem("status")
    return statuses ? JSON.parse(statuses) : []
  })
  const [errorMessage, setErrorMessage] = useState<string>("")

  const handleChangeForm = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setStatusName(e.target.value)
  }

  const validateForm = (statusName: string) => {
    if (!statusName) {
      setErrorMessage("Status name is required")

      throw Error("Status name is required")
    } else if (IsStatusRepeated(statuses, statusName)) {
      setErrorMessage("This status is already achieved.")

      throw Error("This status is already achieved.")
    } else {
      setErrorMessage("")
    }
  }

  const IsStatusRepeated = (
    statuses: string[],
    statusName: string
  ): boolean => {
    const transformedStatus = statuses.map((status) =>
      status.toLocaleLowerCase()
    )

    return transformedStatus.includes(statusName.toLocaleLowerCase())
  }

  const AddStatusToTodoList = (statusName: string) => {
    const statusString = localStorage.getItem("status")
    const statuses: string[] = statusString ? JSON.parse(statusString) : []

    statuses.push(statusName)

    localStorage.setItem("status", JSON.stringify(statuses))
  }

  const handleSubmitAddStatusForm = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    try {
      validateForm(statusName)

      AddStatusToTodoList(statusName)

      setStatusName("")

      window.location.reload()
    } catch (error) {
      console.error(error)

      throw Error
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmitAddStatusForm}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "start",
            gap: "16px",
          }}
        >
          <label>
            Status Name:
            <input
              type='text'
              name='status name'
              value={statusName}
              onChange={handleChangeForm}
            />
          </label>

          {errorMessage && <span style={{ color: "red" }}>{errorMessage}</span>}

          <button type='submit'>Add Status</button>
        </div>
      </form>

      {statuses &&
        statuses.map((status) => {
          return <span>{status}, </span>
        })}
    </div>
  )
}

export default AddStatusForm
