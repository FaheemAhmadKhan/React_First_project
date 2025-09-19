
import ProfileCard from './ProfileCard'

const Profiles = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">
          Profile Cards Demo
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <ProfileCard
            name="John Doe"
            profession="Software Engineer"
            borderColor="border-blue-500"
            backgroundColor="bg-blue-500"
          />

          <ProfileCard
            name="Jane Smith"
            profession="UI/UX Designer"
            borderColor="border-green-500"
            backgroundColor="bg-green-500"
          />

          <ProfileCard
            name="Mike Johnson"
            profession="Data Scientist"
            borderColor="border-purple-500"
            backgroundColor="bg-purple-500"
          />

          <ProfileCard
            name="Sarah Wilson"
            profession="Product Manager"
            borderColor="border-red-500"
            backgroundColor="bg-red-500"
          />

          <ProfileCard
            name="David Brown"
            profession="DevOps Engineer"
            borderColor="border-yellow-500"
            backgroundColor="bg-yellow-500"
          />

          <ProfileCard
            name="Emily Davis"
            profession="Marketing Specialist"
            borderColor="border-pink-500"
            backgroundColor="bg-pink-500"
          />
        </div>
      </div>
    </div>
  )
}

export default Profiles
