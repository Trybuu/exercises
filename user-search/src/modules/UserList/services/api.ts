export const fetchUsers = async () => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users')

    if (!response.ok) {
      throw new Error('Network response failed')
    }

    const data = await response.json()
    return data
  } catch (err) {
    throw new Error('Failed to fetch users', err as Error)
  }
}
