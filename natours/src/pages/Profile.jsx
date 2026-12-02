import useAuth from '../hooks/useAuth';

function Profile() {
  const { user } = useAuth();

  return (
    <div className="pt-32 text-center text-white">
      <h1 className="text-4xl font-bold">Welcome {user?.name}</h1>

      <p className="mt-4">{user?.email}</p>
    </div>
  );
}

export default Profile;
