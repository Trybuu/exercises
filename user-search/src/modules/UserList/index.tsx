import { useEffect, useState } from 'react'
import type { UserData } from '../../types/types'
import { fetchUsers } from './services/api'
import UserCard from './components/UserCard'

export default function UserList() {
  const [users, setUsers] = useState<UserData[]>()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const [filterQuery, setFilterQuery] = useState('')

  useEffect(() => {
    const getUsersData = async () => {
      setIsLoading(true)

      try {
        const usersData = await fetchUsers()
        setUsers(usersData)
      } catch (err) {
        if (err instanceof Error) {
          setError(err)
        } else {
          setError(new Error('An unknown error occurred'))
        }
      } finally {
        setIsLoading(false)
      }
    }

    getUsersData()
  }, [])

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFilterQuery(event.target.value.toLowerCase())
  }

  const filteredUsers = users?.filter((user) =>
    user.name.toLowerCase().includes(filterQuery),
  )

  if (isLoading) {
    return <section>Loading...</section>
  }

  if (error) {
    return <section>Error: {error.message}</section>
  }

  return (
    <section className="flex flex-col gap-4 py-4">
      <input
        type="text"
        placeholder="Search for user"
        onChange={handleSearch}
        className="border border-gray-300 rounded-full px-4 py-2 w-full"
      />

      <div className="flex flex-col gap-2">
        {filteredUsers?.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </section>
  )
}
