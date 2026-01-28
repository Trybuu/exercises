import { useState } from 'react'
import type { UserData } from '../../../types/types'

interface UserCardProps {
  user: UserData
}

export default function UserCard({ user }: UserCardProps) {
  const [hiddenDetails, setHiddenDetails] = useState(true)

  const handleShowDetails = () => {
    setHiddenDetails(!hiddenDetails)
  }

  return (
    <div>
      <div>
        <h2 className="font-bold text-lg">
          {user.name} (@{user.username})
        </h2>
        <p className="text-sm">Email: {user.email}</p>
        <p className="text-sm">Phone: {user.phone}</p>
      </div>

      <div className={`${hiddenDetails && 'hidden'}`}>
        <p className="text-sm">
          Address: {user.address.street}, {user.address.suite},{' '}
          {user.address.city}, {user.address.zipcode}
        </p>
        <p className="text-sm">Website: {user.website}</p>
        <p className="text-sm">Company: {user.company.name}</p>
      </div>

      <button onClick={handleShowDetails} className="cursor-pointer">
        {hiddenDetails ? 'Show details' : 'Hide details'}
      </button>

      <div>
        <hr className="my-2 border-gray-300" />
      </div>
    </div>
  )
}
