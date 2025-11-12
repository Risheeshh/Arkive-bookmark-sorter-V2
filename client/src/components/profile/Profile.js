import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import { 
  User, 
  Mail, 
  Camera, 
  Save, 
  Edit3, 
  Lock, 
  Trash2,
  Upload,
  X,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

const Profile = () => {
  const { user, updateProfile, uploadProfileImage, changePassword, deleteAccount } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    displayName: user?.displayName || '',
    bio: user?.bio || '',
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.displayName.trim()) {
      newErrors.displayName = 'Display name is required';
    }

    if (formData.bio && formData.bio.length > 200) {
      newErrors.bio = 'Bio must be less than 200 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePassword = () => {
    const newErrors = {};

    if (!passwordData.currentPassword) {
      newErrors.currentPassword = 'Current password is required';
    }

    if (!passwordData.newPassword) {
      newErrors.newPassword = 'New password is required';
    } else if (passwordData.newPassword.length < 6) {
      newErrors.newPassword = 'Password must be at least 6 characters';
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    try {
      await updateProfile(formData);
      setIsEditing(false);
    } catch (error) {
      console.error('Profile update error:', error);
    }
  };

  const handlePasswordSave = async () => {
    if (!validatePassword()) return;

    try {
      await changePassword(passwordData.currentPassword, passwordData.newPassword);
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });
      setIsChangingPassword(false);
    } catch (error) {
      console.error('Password change error:', error);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setErrors({ image: 'File size must be less than 5MB' });
      return;
    }

    setIsUploading(true);
    try {
      await uploadProfileImage(file);
      setErrors({});
    } catch (error) {
      console.error('Image upload error:', error);
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      try {
        await deleteAccount();
      } catch (error) {
        console.error('Account deletion error:', error);
      }
    }
  };

  const InputField = ({ name, label, type = 'text', icon, placeholder, multiline = false, maxLength }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <label className="block text-sm font-medium text-white/80 mb-2">
        {label}
      </label>
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40">
            {icon}
          </div>
        )}
        {multiline ? (
          <textarea
            name={name}
            value={formData[name]}
            onChange={handleInputChange}
            placeholder={placeholder}
            maxLength={maxLength}
            rows={4}
            className={`input-primary ${icon ? 'pl-10' : ''} resize-none`}
            disabled={!isEditing}
          />
        ) : (
          <input
            type={type}
            name={name}
            value={formData[name]}
            onChange={handleInputChange}
            placeholder={placeholder}
            maxLength={maxLength}
            className={`input-primary ${icon ? 'pl-10' : ''}`}
            disabled={!isEditing}
          />
        )}
      </div>
      {errors[name] && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center space-x-1 mt-1 text-red-400 text-sm"
        >
          <AlertCircle className="w-4 h-4" />
          <span>{errors[name]}</span>
        </motion.div>
      )}
      {maxLength && (
        <p className="text-white/40 text-xs mt-1">
          {formData[name]?.length || 0}/{maxLength} characters
        </p>
      )}
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-900 via-dark-900 to-secondary-900 pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Profile Settings
          </h1>
          <p className="text-xl text-white/70">
            Manage your account and personalize your experience
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Picture Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="card p-6 text-center">
              <div className="relative mb-6">
                <div className="w-32 h-32 mx-auto relative">
                  {user?.profileImage ? (
                    <img
                      src={user.profileImage}
                      alt={user.displayName || user.username}
                      className="w-32 h-32 rounded-full object-cover border-4 border-white/20"
                    />
                  ) : (
                    <div className="w-32 h-32 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 flex items-center justify-center border-4 border-white/20">
                      <span className="text-white font-bold text-3xl">
                        {(user?.displayName || user?.username || 'U').charAt(0).toUpperCase()}
                      </span>
                    </div>
                  )}
                  
                  {isUploading && (
                    <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center">
                      <div className="spinner w-8 h-8"></div>
                    </div>
                  )}
                </div>

                <motion.button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading}
                  className="absolute bottom-0 right-0 w-10 h-10 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center text-white shadow-lg"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Camera className="w-5 h-5" />
                </motion.button>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />

              <h3 className="text-xl font-bold text-white mb-2">
                {user?.displayName || user?.username}
              </h3>
              <p className="text-white/60 mb-4">{user?.email}</p>

              {errors.image && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-400 text-sm mb-4"
                >
                  {errors.image}
                </motion.div>
              )}

              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className="btn-ghost w-full"
              >
                <Upload className="w-4 h-4 mr-2" />
                {isUploading ? 'Uploading...' : 'Change Photo'}
              </button>
            </div>
          </motion.div>

          {/* Profile Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Basic Information */}
            <div className="card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">Basic Information</h2>
                <motion.button
                  onClick={() => setIsEditing(!isEditing)}
                  className={`p-2 rounded-lg transition-colors ${
                    isEditing 
                      ? 'bg-primary-500 text-white' 
                      : 'bg-white/10 text-white/60 hover:text-white'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {isEditing ? <Save className="w-5 h-5" /> : <Edit3 className="w-5 h-5" />}
                </motion.button>
              </div>

              <div className="space-y-6">
                <InputField
                  name="displayName"
                  label="Display Name"
                  icon={<User className="w-5 h-5" />}
                  placeholder="Enter your display name"
                  maxLength={50}
                />

                <InputField
                  name="bio"
                  label="Bio"
                  icon={<User className="w-5 h-5" />}
                  placeholder="Tell us about yourself..."
                  multiline={true}
                  maxLength={200}
                />

                {isEditing && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex space-x-4"
                  >
                    <button
                      onClick={handleSave}
                      className="btn-primary flex-1"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </button>
                    <button
                      onClick={() => {
                        setIsEditing(false);
                        setFormData({
                          displayName: user?.displayName || '',
                          bio: user?.bio || '',
                        });
                        setErrors({});
                      }}
                      className="btn-ghost flex-1"
                    >
                      <X className="w-4 h-4 mr-2" />
                      Cancel
                    </button>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Change Password */}
            <div className="card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">Security</h2>
                <motion.button
                  onClick={() => setIsChangingPassword(!isChangingPassword)}
                  className={`p-2 rounded-lg transition-colors ${
                    isChangingPassword 
                      ? 'bg-primary-500 text-white' 
                      : 'bg-white/10 text-white/60 hover:text-white'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Lock className="w-5 h-5" />
                </motion.button>
              </div>

              {isChangingPassword ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <InputField
                    name="currentPassword"
                    label="Current Password"
                    type="password"
                    icon={<Lock className="w-5 h-5" />}
                    placeholder="Enter your current password"
                  />

                  <InputField
                    name="newPassword"
                    label="New Password"
                    type="password"
                    icon={<Lock className="w-5 h-5" />}
                    placeholder="Enter your new password"
                  />

                  <InputField
                    name="confirmPassword"
                    label="Confirm New Password"
                    type="password"
                    icon={<Lock className="w-5 h-5" />}
                    placeholder="Confirm your new password"
                  />

                  <div className="flex space-x-4">
                    <button
                      onClick={handlePasswordSave}
                      className="btn-primary flex-1"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Update Password
                    </button>
                    <button
                      onClick={() => {
                        setIsChangingPassword(false);
                        setPasswordData({
                          currentPassword: '',
                          newPassword: '',
                          confirmPassword: '',
                        });
                        setErrors({});
                      }}
                      className="btn-ghost flex-1"
                    >
                      <X className="w-4 h-4 mr-2" />
                      Cancel
                    </button>
                  </div>
                </motion.div>
              ) : (
                <p className="text-white/60">
                  Click the lock icon to change your password
                </p>
              )}
            </div>

            {/* Danger Zone */}
            <div className="card p-6 border border-red-500/20">
              <h2 className="text-2xl font-bold text-red-400 mb-6">Danger Zone</h2>
              <p className="text-white/60 mb-6">
                Once you delete your account, there is no going back. Please be certain.
              </p>
              <button
                onClick={handleDeleteAccount}
                className="btn-accent bg-red-500 hover:bg-red-600"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete Account
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Profile; 