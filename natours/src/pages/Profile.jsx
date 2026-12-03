import { useState } from 'react';
import useAuth from '../hooks/useAuth';
import { updateProfile, updatePassword } from '../api/authApi';

function Profile() {
  const { user, setUser } = useAuth();

  const [isEditing, setIsEditing] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingPassword, setIsLoadingPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    password: '',
    passwordConfirm: '',
  });

  const [activeTab, setActiveTab] = useState('profile');

  const joinedDate = new Date(user?.createdAt).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async () => {
    try {
      setIsLoading(true);
      const data = await updateProfile(formData);

      setUser(data.data.user);

      setIsLoading(false);
      setIsEditing(false);
    } catch (error) {
      console.log(error);
    }
  };

  const handlePasswordChange = (e) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePasswordUpdate = async () => {
    try {
      setIsLoadingPassword(true);
      const data = await updatePassword(passwordData);

      setUser(data.data.user);

      setPasswordData({
        currentPassword: '',
        password: '',
        passwordConfirm: '',
      });
      setIsLoadingPassword(false);

      alert('Password updated successfully');
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="bg-primary min-h-screen px-6 pt-32 pb-20 text-white">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-4">
        {/* Sidebar */}
        <aside className="bg-secondary h-fit rounded-3xl p-5">
          <h2 className="mb-6 px-4 text-xl font-bold">My Account</h2>

          <button
            onClick={() => setActiveTab('profile')}
            className={`mb-3 w-full rounded-xl px-5 py-3 text-left font-semibold transition ${
              activeTab === 'profile' ? 'bg-tertiary text-primary' : 'hover:bg-white/10'
            }`}
          >
            Profile
          </button>

          <button
            onClick={() => setActiveTab('bookings')}
            className={`mb-3 w-full rounded-xl px-5 py-3 text-left font-semibold transition ${
              activeTab === 'bookings' ? 'bg-tertiary text-primary' : 'hover:bg-white/10'
            }`}
          >
            My Bookings
          </button>

          <button
            onClick={() => setActiveTab('reviews')}
            className={`w-full rounded-xl px-5 py-3 text-left font-semibold transition ${
              activeTab === 'reviews' ? 'bg-tertiary text-primary' : 'hover:bg-white/10'
            }`}
          >
            My Reviews
          </button>
        </aside>

        {/* Main Content */}
        <main className="space-y-8 md:col-span-3">
          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <>
              {/* Profile Header */}
              <div className="bg-secondary rounded-3xl p-8 shadow-xl backdrop-blur-lg">
                <div className="flex flex-col items-center gap-5 md:flex-row">
                  <div className="bg-tertiary text-primary flex h-32 w-32 items-center justify-center rounded-full text-5xl font-bold">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>

                  <div className="text-center md:text-left">
                    <h1 className="text-4xl font-bold">{user?.name}</h1>

                    <p className="mt-2 text-white/70">{user?.email}</p>

                    <p className="mt-2 text-sm text-white/50">Member since {joinedDate}</p>
                  </div>
                </div>
              </div>

              {/* Personal Information */}
              <div className="bg-secondary rounded-3xl p-8 backdrop-blur-lg">
                <h2 className="mb-6 text-2xl font-bold">Personal Information</h2>

                <div className="grid gap-5 md:grid-cols-2">
                  <InfoCard
                    title="Full Name"
                    value={user?.name}
                    editable={isEditing}
                    name="name"
                    formData={formData}
                    handleChange={handleChange}
                  />

                  <InfoCard
                    title="Email Address"
                    value={user?.email}
                    editable={isEditing}
                    name="email"
                    formData={formData}
                    handleChange={handleChange}
                  />
                </div>

                {/* Security Section */}
                <div className="bg-secondary rounded-3xl p-8 backdrop-blur-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold">Security</h2>

                      <p className="mt-1 text-sm text-white/50">
                        Manage your account password and security settings.
                      </p>
                    </div>

                    {!isChangingPassword && (
                      <button
                        onClick={() => setIsChangingPassword(true)}
                        className="bg-tertiary text-primary rounded-full px-6 py-3 font-semibold transition hover:opacity-90"
                      >
                        Change Password
                      </button>
                    )}
                  </div>

                  {isChangingPassword && (
                    <div className="mt-8 space-y-5">
                      <div>
                        <label className="mb-2 block text-sm text-white/60">Current Password</label>

                        <input
                          type="password"
                          name="currentPassword"
                          value={passwordData.currentPassword}
                          onChange={handlePasswordChange}
                          placeholder="Enter current password"
                          className="focus:border-tertiary w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition outline-none"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm text-white/60">New Password</label>

                        <input
                          type="password"
                          name="password"
                          value={passwordData.password}
                          onChange={handlePasswordChange}
                          placeholder="Enter new password"
                          className="focus:border-tertiary w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition outline-none"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm text-white/60">
                          Confirm New Password
                        </label>

                        <input
                          type="password"
                          name="passwordConfirm"
                          value={passwordData.passwordConfirm}
                          onChange={handlePasswordChange}
                          placeholder="Confirm new password"
                          className="focus:border-tertiary w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition outline-none"
                        />
                      </div>

                      <div className="flex gap-4">
                        <button
                          onClick={handlePasswordUpdate}
                          disabled={isLoadingPassword}
                          className="bg-tertiary text-primary rounded-full px-8 py-3 font-semibold transition hover:opacity-90"
                        >
                          {isLoadingPassword ? 'Updating...' : 'Update Password'}
                        </button>

                        <button
                          onClick={() => {
                            setIsChangingPassword(false);

                            setPasswordData({
                              currentPassword: '',
                              password: '',
                              passwordConfirm: '',
                            });
                          }}
                          className="rounded-full border border-white/20 bg-white/10 px-8 py-3 font-semibold transition hover:bg-white/20"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {isEditing ? (
                  <div className="mt-8 flex gap-4">
                    <button
                      onClick={handleUpdate}
                      disabled={isLoading}
                      className="bg-tertiary text-primary rounded-full px-8 py-3 font-semibold transition hover:opacity-90"
                    >
                      {isLoading ? 'Saving...' : 'Save Changes'}
                    </button>

                    <button
                      onClick={() => {
                        setIsEditing(false);

                        setFormData({
                          name: user.name,
                          email: user.email,
                        });
                      }}
                      className="rounded-full border border-white/20 bg-white/10 px-8 py-3 font-semibold transition hover:bg-white/20"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="bg-tertiary text-primary mt-8 rounded-full px-8 py-3 font-semibold transition hover:opacity-90"
                  >
                    Edit Profile
                  </button>
                )}
              </div>
            </>
          )}

          {/* BOOKINGS TAB */}
          {activeTab === 'bookings' && (
            <div className="bg-secondary rounded-3xl p-8 backdrop-blur-lg">
              <h2 className="mb-6 text-2xl font-bold">My Bookings</h2>

              <div className="rounded-xl bg-white/5 p-5">
                <div className="flex flex-col justify-between gap-4 md:flex-row">
                  <div>
                    <h3 className="text-xl font-semibold">Goa Beach Escape</h3>

                    <p className="mt-1 text-white/60">12 January 2027 - 15 January 2027</p>
                  </div>

                  <span className="self-start rounded-full bg-green-500/20 px-4 py-2 text-green-300">
                    Confirmed
                  </span>
                </div>

                <button className="text-tertiary mt-4 font-medium">View Booking Details</button>
              </div>
            </div>
          )}

          {/* REVIEWS TAB */}
          {activeTab === 'reviews' && (
            <div className="bg-secondary rounded-3xl p-8 backdrop-blur-lg">
              <h2 className="mb-6 text-2xl font-bold">My Reviews</h2>

              <div className="rounded-xl bg-white/5 p-5">
                <div className="flex justify-between">
                  <h3 className="font-semibold">Goa Beach Escape</h3>

                  <span className="text-yellow-300">⭐⭐⭐⭐⭐</span>
                </div>

                <p className="mt-3 text-white/70">
                  Amazing experience, beautiful location and great service.
                </p>
              </div>
            </div>
          )}
        </main>
      </div>
    </section>
  );
}

function InfoCard({ title, value, editable, name, formData, handleChange }) {
  return (
    <div className="rounded-xl bg-white/5 p-5">
      <p className="text-sm text-white/50">{title}</p>

      {editable ? (
        <input
          name={name}
          value={formData[name]}
          onChange={handleChange}
          className="mt-2 w-full rounded-lg bg-white/10 px-3 py-2 outline-none"
        />
      ) : (
        <p className="mt-1 text-lg">{value}</p>
      )}
    </div>
  );
}

export default Profile;
