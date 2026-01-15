'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import {
  User,
  Mail,
  Phone,
  Lock,
  Globe,
  Bell,
  Shield,
  Trash2,
  Camera,
  Save,
} from 'lucide-react';
import { doc, updateDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import {
  updatePassword,
  updateEmail,
  EmailAuthProvider,
  reauthenticateWithCredential,
  deleteUser,
} from 'firebase/auth';
import { db, auth } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import toast from 'react-hot-toast';

export default function SettingsPage() {
  const params = useParams();
  const router = useRouter();
  const locale = params.locale as string;
  const t = useTranslations('nav');
  const { user, userData, signOut } = useAuth();

  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);

  // Profile form
  const [displayName, setDisplayName] = useState(userData?.displayName || '');
  const [phone, setPhone] = useState(userData?.phone || '');

  // Password form
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Preferences
  const [language, setLanguage] = useState(locale);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);

  const handleUpdateProfile = async () => {
    if (!user) return;

    setLoading(true);
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        displayName: displayName.trim(),
        phone: phone.trim() || null,
        updatedAt: serverTimestamp(),
      });

      toast.success(locale === 'ar' ? 'تم تحديث الملف الشخصي' : 'Profile updated');
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error(locale === 'ar' ? 'حدث خطأ' : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePassword = async () => {
    if (!user || !user.email) return;

    if (newPassword !== confirmPassword) {
      toast.error(locale === 'ar' ? 'كلمات المرور غير متطابقة' : 'Passwords do not match');
      return;
    }

    if (newPassword.length < 6) {
      toast.error(locale === 'ar' ? 'كلمة المرور قصيرة جداً' : 'Password is too short');
      return;
    }

    setLoading(true);
    try {
      // Re-authenticate
      const credential = EmailAuthProvider.credential(user.email, currentPassword);
      await reauthenticateWithCredential(user, credential);

      // Update password
      await updatePassword(user, newPassword);

      toast.success(locale === 'ar' ? 'تم تحديث كلمة المرور' : 'Password updated');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (error: unknown) {
      console.error('Error updating password:', error);
      if ((error as { code?: string }).code === 'auth/wrong-password') {
        toast.error(locale === 'ar' ? 'كلمة المرور الحالية غير صحيحة' : 'Current password is incorrect');
      } else {
        toast.error(locale === 'ar' ? 'حدث خطأ' : 'An error occurred');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateLanguage = async (newLocale: string) => {
    setLanguage(newLocale);
    router.push(`/${newLocale}/settings`);
  };

  const handleDeleteAccount = async () => {
    const confirmation = prompt(
      locale === 'ar'
        ? 'للتأكيد، اكتب "حذف حسابي"'
        : 'To confirm, type "delete my account"'
    );

    if (
      confirmation !== 'حذف حسابي' &&
      confirmation?.toLowerCase() !== 'delete my account'
    ) {
      return;
    }

    if (!user) return;

    setLoading(true);
    try {
      // Delete user data from Firestore
      await deleteDoc(doc(db, 'users', user.uid));

      // Delete Firebase Auth user
      await deleteUser(user);

      toast.success(locale === 'ar' ? 'تم حذف الحساب' : 'Account deleted');
      router.push(`/${locale}`);
    } catch (error) {
      console.error('Error deleting account:', error);
      toast.error(
        locale === 'ar'
          ? 'حدث خطأ. قد تحتاج لتسجيل الدخول مرة أخرى'
          : 'An error occurred. You may need to log in again'
      );
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'profile', label: locale === 'ar' ? 'الملف الشخصي' : 'Profile', icon: User },
    { id: 'security', label: locale === 'ar' ? 'الأمان' : 'Security', icon: Lock },
    { id: 'preferences', label: locale === 'ar' ? 'التفضيلات' : 'Preferences', icon: Globe },
    { id: 'notifications', label: locale === 'ar' ? 'الإشعارات' : 'Notifications', icon: Bell },
    { id: 'danger', label: locale === 'ar' ? 'منطقة الخطر' : 'Danger Zone', icon: Shield },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">{t('settings')}</h1>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Tabs */}
        <div className="md:w-48 flex-shrink-0">
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-indigo-50 text-indigo-600'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1 card p-6">
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-slate-900">
                {locale === 'ar' ? 'الملف الشخصي' : 'Profile'}
              </h2>

              {/* Avatar */}
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-indigo-100 flex items-center justify-center">
                  <span className="text-2xl font-bold text-indigo-600">
                    {userData?.displayName?.charAt(0).toUpperCase() || 'U'}
                  </span>
                </div>
                <div>
                  <Button variant="secondary" size="sm" icon={<Camera className="w-4 h-4" />}>
                    {locale === 'ar' ? 'تغيير الصورة' : 'Change Photo'}
                  </Button>
                </div>
              </div>

              <Input
                label={locale === 'ar' ? 'الاسم' : 'Name'}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                icon={<User className="w-4 h-4" />}
              />

              <Input
                label={locale === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                value={userData?.email || ''}
                disabled
                icon={<Mail className="w-4 h-4" />}
              />

              <Input
                label={locale === 'ar' ? 'رقم الهاتف' : 'Phone'}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                icon={<Phone className="w-4 h-4" />}
              />

              <Button
                onClick={handleUpdateProfile}
                loading={loading}
                icon={<Save className="w-4 h-4" />}
              >
                {locale === 'ar' ? 'حفظ التغييرات' : 'Save Changes'}
              </Button>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-slate-900">
                {locale === 'ar' ? 'تغيير كلمة المرور' : 'Change Password'}
              </h2>

              <Input
                type="password"
                label={locale === 'ar' ? 'كلمة المرور الحالية' : 'Current Password'}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                icon={<Lock className="w-4 h-4" />}
              />

              <Input
                type="password"
                label={locale === 'ar' ? 'كلمة المرور الجديدة' : 'New Password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                icon={<Lock className="w-4 h-4" />}
              />

              <Input
                type="password"
                label={locale === 'ar' ? 'تأكيد كلمة المرور' : 'Confirm Password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                icon={<Lock className="w-4 h-4" />}
              />

              <Button
                onClick={handleUpdatePassword}
                loading={loading}
                icon={<Save className="w-4 h-4" />}
              >
                {locale === 'ar' ? 'تحديث كلمة المرور' : 'Update Password'}
              </Button>
            </div>
          )}

          {/* Preferences Tab */}
          {activeTab === 'preferences' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-slate-900">
                {locale === 'ar' ? 'التفضيلات' : 'Preferences'}
              </h2>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  {locale === 'ar' ? 'اللغة' : 'Language'}
                </label>
                <select
                  value={language}
                  onChange={(e) => handleUpdateLanguage(e.target.value)}
                  className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                >
                  <option value="ar">العربية</option>
                  <option value="en">English</option>
                  <option value="fr">Français</option>
                  <option value="es">Español</option>
                </select>
              </div>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-slate-900">
                {locale === 'ar' ? 'الإشعارات' : 'Notifications'}
              </h2>

              <div className="space-y-4">
                <label className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-slate-900">
                      {locale === 'ar' ? 'إشعارات البريد الإلكتروني' : 'Email Notifications'}
                    </p>
                    <p className="text-sm text-slate-500">
                      {locale === 'ar'
                        ? 'استلام الإشعارات عبر البريد الإلكتروني'
                        : 'Receive notifications via email'}
                    </p>
                  </div>
                  <button
                    onClick={() => setEmailNotifications(!emailNotifications)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      emailNotifications ? 'bg-indigo-600' : 'bg-slate-200'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                        emailNotifications ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </label>

                <label className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-slate-900">
                      {locale === 'ar' ? 'إشعارات الهاتف' : 'Push Notifications'}
                    </p>
                    <p className="text-sm text-slate-500">
                      {locale === 'ar'
                        ? 'استلام الإشعارات على الهاتف'
                        : 'Receive push notifications'}
                    </p>
                  </div>
                  <button
                    onClick={() => setPushNotifications(!pushNotifications)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      pushNotifications ? 'bg-indigo-600' : 'bg-slate-200'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                        pushNotifications ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </label>
              </div>
            </div>
          )}

          {/* Danger Zone Tab */}
          {activeTab === 'danger' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-red-600">
                {locale === 'ar' ? 'منطقة الخطر' : 'Danger Zone'}
              </h2>

              <div className="p-4 border-2 border-red-200 rounded-lg bg-red-50">
                <h3 className="font-medium text-red-900">
                  {locale === 'ar' ? 'حذف الحساب' : 'Delete Account'}
                </h3>
                <p className="text-sm text-red-700 mt-1 mb-4">
                  {locale === 'ar'
                    ? 'بمجرد حذف حسابك، سيتم حذف جميع بياناتك بشكل دائم. هذا الإجراء لا يمكن التراجع عنه.'
                    : 'Once you delete your account, all your data will be permanently deleted. This action cannot be undone.'}
                </p>
                <Button
                  variant="ghost"
                  className="bg-red-600 text-white hover:bg-red-700"
                  icon={<Trash2 className="w-4 h-4" />}
                  onClick={handleDeleteAccount}
                  loading={loading}
                >
                  {locale === 'ar' ? 'حذف حسابي' : 'Delete My Account'}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
