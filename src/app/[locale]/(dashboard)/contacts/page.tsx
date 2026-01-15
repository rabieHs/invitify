'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import {
  Plus,
  Search,
  Upload,
  Download,
  Users,
  UserPlus,
  Trash2,
  Edit,
  MoreVertical,
  Phone,
  Mail,
  FolderPlus,
  Check,
  User,
} from 'lucide-react';
import {
  collection,
  query,
  where,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
  serverTimestamp,
  orderBy,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import toast from 'react-hot-toast';
import type { ContactGender } from '@/types';

interface Contact {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  gender?: ContactGender;
  groupIds: string[];
  createdAt: Date;
}

interface ContactGroup {
  id: string;
  name: string;
  color: string;
}

const groupColors = [
  '#ef4444', '#f97316', '#f59e0b', '#84cc16',
  '#22c55e', '#14b8a6', '#0ea5e9', '#6366f1',
  '#a855f7', '#ec4899',
];

export default function ContactsPage() {
  const params = useParams();
  const locale = params.locale as string;
  const t = useTranslations('contacts');
  const tCommon = useTranslations('common');
  const { user } = useAuth();

  const [contacts, setContacts] = useState<Contact[]>([]);
  const [groups, setGroups] = useState<ContactGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);
  const [selectedContacts, setSelectedContacts] = useState<string[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showGroupModal, setShowGroupModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);

  // Form states
  const [newContact, setNewContact] = useState<{ name: string; email: string; phone: string; gender: ContactGender | '' }>({ name: '', email: '', phone: '', gender: '' });
  const [newGroup, setNewGroup] = useState({ name: '', color: groupColors[0] });

  useEffect(() => {
    if (user) {
      fetchContacts();
      fetchGroups();
    }
  }, [user]);

  const fetchContacts = async () => {
    if (!user) return;
    try {
      const q = query(
        collection(db, 'contacts'),
        where('userId', '==', user.uid),
        orderBy('name')
      );
      const snapshot = await getDocs(q);
      const contactsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate() || new Date(),
      })) as Contact[];
      setContacts(contactsData);
    } catch (error) {
      console.error('Error fetching contacts:', error);
      toast.error(t('errorLoading'));
    } finally {
      setLoading(false);
    }
  };

  const fetchGroups = async () => {
    if (!user) return;
    try {
      const q = query(
        collection(db, 'contactGroups'),
        where('userId', '==', user.uid)
      );
      const snapshot = await getDocs(q);
      const groupsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as ContactGroup[];
      setGroups(groupsData);
    } catch (error) {
      console.error('Error fetching groups:', error);
    }
  };

  const handleAddContact = async () => {
    if (!user || !newContact.name.trim()) {
      toast.error(t('nameRequired'));
      return;
    }

    try {
      await addDoc(collection(db, 'contacts'), {
        userId: user.uid,
        name: newContact.name.trim(),
        email: newContact.email.trim() || null,
        phone: newContact.phone.trim() || null,
        gender: newContact.gender || null,
        groupIds: [],
        createdAt: serverTimestamp(),
      });

      toast.success(t('contactAdded'));
      setNewContact({ name: '', email: '', phone: '', gender: '' });
      setShowAddModal(false);
      fetchContacts();
    } catch (error) {
      console.error('Error adding contact:', error);
      toast.error(t('errorAdding'));
    }
  };

  const handleUpdateContact = async () => {
    if (!editingContact) return;

    try {
      await updateDoc(doc(db, 'contacts', editingContact.id), {
        name: editingContact.name,
        email: editingContact.email || null,
        phone: editingContact.phone || null,
        gender: editingContact.gender || null,
        updatedAt: serverTimestamp(),
      });

      toast.success(t('contactUpdated'));
      setEditingContact(null);
      fetchContacts();
    } catch (error) {
      console.error('Error updating contact:', error);
      toast.error(t('errorUpdating'));
    }
  };

  const handleDeleteContact = async (contactId: string) => {
    if (!confirm(t('confirmDelete'))) {
      return;
    }

    try {
      await deleteDoc(doc(db, 'contacts', contactId));
      toast.success(t('contactDeleted'));
      fetchContacts();
    } catch (error) {
      console.error('Error deleting contact:', error);
      toast.error(t('errorDeleting'));
    }
  };

  const handleDeleteSelected = async () => {
    if (!confirm(t('confirmDeleteMultiple', { count: selectedContacts.length }))) {
      return;
    }

    try {
      await Promise.all(
        selectedContacts.map((id) => deleteDoc(doc(db, 'contacts', id)))
      );
      toast.success(t('contactsDeleted'));
      setSelectedContacts([]);
      fetchContacts();
    } catch (error) {
      console.error('Error deleting contacts:', error);
      toast.error(t('errorDeleting'));
    }
  };

  const handleAddGroup = async () => {
    if (!user || !newGroup.name.trim()) return;

    try {
      await addDoc(collection(db, 'contactGroups'), {
        userId: user.uid,
        name: newGroup.name.trim(),
        color: newGroup.color,
        createdAt: serverTimestamp(),
      });

      toast.success(t('groupAdded'));
      setNewGroup({ name: '', color: groupColors[0] });
      setShowGroupModal(false);
      fetchGroups();
    } catch (error) {
      console.error('Error adding group:', error);
      toast.error(t('errorAddingGroup'));
    }
  };

  const handleImportCSV = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const text = event.target?.result as string;
        const lines = text.split('\n');
        const headers = lines[0].split(',').map((h) => h.trim().toLowerCase());

        const nameIndex = headers.findIndex((h) => h.includes('name') || h.includes('اسم'));
        const emailIndex = headers.findIndex((h) => h.includes('email') || h.includes('بريد'));
        const phoneIndex = headers.findIndex((h) => h.includes('phone') || h.includes('هاتف'));
        const genderIndex = headers.findIndex((h) => h.includes('gender') || h.includes('جنس'));

        if (nameIndex === -1) {
          toast.error(t('nameColumnNotFound'));
          return;
        }

        const parseGender = (value: string): ContactGender | null => {
          const lower = value.toLowerCase().trim();
          if (lower === 'male' || lower === 'm' || lower === 'ذكر') return 'male';
          if (lower === 'female' || lower === 'f' || lower === 'أنثى') return 'female';
          return null;
        };

        const contactsToAdd = [];
        for (let i = 1; i < lines.length; i++) {
          const values = lines[i].split(',').map((v) => v.trim());
          if (values[nameIndex]) {
            contactsToAdd.push({
              userId: user.uid,
              name: values[nameIndex],
              email: emailIndex !== -1 ? values[emailIndex] || null : null,
              phone: phoneIndex !== -1 ? values[phoneIndex] || null : null,
              gender: genderIndex !== -1 ? parseGender(values[genderIndex]) : null,
              groupIds: [],
              createdAt: serverTimestamp(),
            });
          }
        }

        await Promise.all(
          contactsToAdd.map((contact) => addDoc(collection(db, 'contacts'), contact))
        );

        toast.success(t('contactsImported', { count: contactsToAdd.length }));
        setShowImportModal(false);
        fetchContacts();
      } catch (error) {
        console.error('Error importing contacts:', error);
        toast.error(t('errorImporting'));
      }
    };
    reader.readAsText(file);
  };

  const handleExportCSV = () => {
    const headers = ['Name', 'Email', 'Phone', 'Gender'];
    const rows = contacts.map((c) => [c.name, c.email || '', c.phone || '', c.gender || '']);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'contacts.csv';
    a.click();
    URL.revokeObjectURL(url);

    toast.success(t('contactsExported'));
  };

  const toggleContactSelection = (contactId: string) => {
    setSelectedContacts((prev) =>
      prev.includes(contactId)
        ? prev.filter((id) => id !== contactId)
        : [...prev, contactId]
    );
  };

  const toggleSelectAll = () => {
    if (selectedContacts.length === filteredContacts.length) {
      setSelectedContacts([]);
    } else {
      setSelectedContacts(filteredContacts.map((c) => c.id));
    }
  };

  const filteredContacts = contacts.filter((contact) => {
    const matchesSearch =
      contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.phone?.includes(searchQuery);

    const matchesGroup =
      !selectedGroup || contact.groupIds.includes(selectedGroup);

    return matchesSearch && matchesGroup;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{t('title')}</h1>
          <p className="text-slate-500">
            {t('contactCount', { count: contacts.length })}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            icon={<FolderPlus className="w-4 h-4" />}
            onClick={() => setShowGroupModal(true)}
          >
            {t('newGroup')}
          </Button>
          <Button
            size="sm"
            icon={<Plus className="w-4 h-4" />}
            onClick={() => setShowAddModal(true)}
          >
            {t('addContact')}
          </Button>
        </div>
      </div>

      {/* Actions Bar */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder={t('searchContacts')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full ps-10 pe-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          />
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            icon={<Upload className="w-4 h-4" />}
            onClick={() => setShowImportModal(true)}
          >
            {t('import')}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            icon={<Download className="w-4 h-4" />}
            onClick={handleExportCSV}
          >
            {t('export')}
          </Button>
          {selectedContacts.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              icon={<Trash2 className="w-4 h-4" />}
              onClick={handleDeleteSelected}
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              {t('delete')} ({selectedContacts.length})
            </Button>
          )}
        </div>
      </div>

      {/* Groups Filter */}
      {groups.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          <button
            onClick={() => setSelectedGroup(null)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              !selectedGroup
                ? 'bg-indigo-100 text-indigo-700'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {t('all')}
          </button>
          {groups.map((group) => (
            <button
              key={group.id}
              onClick={() => setSelectedGroup(group.id)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors flex items-center gap-1.5 ${
                selectedGroup === group.id
                  ? 'bg-indigo-100 text-indigo-700'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: group.color }}
              />
              {group.name}
            </button>
          ))}
        </div>
      )}

      {/* Contacts List */}
      {filteredContacts.length === 0 ? (
        <div className="card p-12 text-center">
          <Users className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-slate-900 mb-2">
            {t('noContacts')}
          </h3>
          <p className="text-slate-500 mb-4">
            {t('noContactsDescription')}
          </p>
          <Button
            icon={<Plus className="w-4 h-4" />}
            onClick={() => setShowAddModal(true)}
          >
            {t('addContact')}
          </Button>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="w-12 p-4">
                  <input
                    type="checkbox"
                    checked={selectedContacts.length === filteredContacts.length}
                    onChange={toggleSelectAll}
                    className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                  />
                </th>
                <th className="text-start p-4 text-sm font-medium text-slate-600">
                  {t('name')}
                </th>
                <th className="text-start p-4 text-sm font-medium text-slate-600 hidden sm:table-cell">
                  {t('email')}
                </th>
                <th className="text-start p-4 text-sm font-medium text-slate-600 hidden md:table-cell">
                  {t('phone')}
                </th>
                <th className="w-20 p-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredContacts.map((contact) => (
                <tr
                  key={contact.id}
                  className="hover:bg-slate-50 transition-colors"
                >
                  <td className="p-4">
                    <input
                      type="checkbox"
                      checked={selectedContacts.includes(contact.id)}
                      onChange={() => toggleContactSelection(contact.id)}
                      className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                    />
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        contact.gender === 'female' ? 'bg-pink-100' : 'bg-indigo-100'
                      }`}>
                        <span className={`font-medium ${
                          contact.gender === 'female' ? 'text-pink-600' : 'text-indigo-600'
                        }`}>
                          {contact.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-slate-900">{contact.name}</p>
                          {contact.gender && (
                            <span className={`text-xs px-1.5 py-0.5 rounded ${
                              contact.gender === 'female'
                                ? 'bg-pink-100 text-pink-600'
                                : 'bg-indigo-100 text-indigo-600'
                            }`}>
                              {contact.gender === 'male' ? t('male').charAt(0) : t('female').charAt(0)}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-slate-500 sm:hidden">
                          {contact.email || contact.phone}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 hidden sm:table-cell">
                    {contact.email ? (
                      <a
                        href={`mailto:${contact.email}`}
                        className="text-slate-600 hover:text-indigo-600 flex items-center gap-1"
                      >
                        <Mail className="w-4 h-4" />
                        {contact.email}
                      </a>
                    ) : (
                      <span className="text-slate-400">-</span>
                    )}
                  </td>
                  <td className="p-4 hidden md:table-cell">
                    {contact.phone ? (
                      <a
                        href={`tel:${contact.phone}`}
                        className="text-slate-600 hover:text-indigo-600 flex items-center gap-1"
                      >
                        <Phone className="w-4 h-4" />
                        {contact.phone}
                      </a>
                    ) : (
                      <span className="text-slate-400">-</span>
                    )}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setEditingContact(contact)}
                        className="p-2 hover:bg-slate-100 rounded-lg"
                      >
                        <Edit className="w-4 h-4 text-slate-500" />
                      </button>
                      <button
                        onClick={() => handleDeleteContact(contact.id)}
                        className="p-2 hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add Contact Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-md p-6 space-y-4">
            <h2 className="text-xl font-bold text-slate-900">{t('addContact')}</h2>
            <Input
              label={t('name')}
              value={newContact.name}
              onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
              placeholder={t('namePlaceholder')}
              required
            />
            <Input
              label={t('email')}
              type="email"
              value={newContact.email}
              onChange={(e) => setNewContact({ ...newContact, email: e.target.value })}
              placeholder="email@example.com"
            />
            <Input
              label={t('phone')}
              type="tel"
              value={newContact.phone}
              onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })}
              placeholder="+1234567890"
            />
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                {t('gender')}
              </label>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setNewContact({ ...newContact, gender: 'male' })}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border-2 transition-all ${
                    newContact.gender === 'male'
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                      : 'border-slate-200 hover:border-slate-300 text-slate-600'
                  }`}
                >
                  <User className="w-4 h-4" />
                  {t('male')}
                </button>
                <button
                  type="button"
                  onClick={() => setNewContact({ ...newContact, gender: 'female' })}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border-2 transition-all ${
                    newContact.gender === 'female'
                      ? 'border-pink-600 bg-pink-50 text-pink-700'
                      : 'border-slate-200 hover:border-slate-300 text-slate-600'
                  }`}
                >
                  <User className="w-4 h-4" />
                  {t('female')}
                </button>
              </div>
            </div>
            <div className="flex items-center gap-3 pt-4">
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => {
                  setShowAddModal(false);
                  setNewContact({ name: '', email: '', phone: '', gender: '' });
                }}
              >
                {tCommon('cancel')}
              </Button>
              <Button className="flex-1" onClick={handleAddContact}>
                {t('add')}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Contact Modal */}
      {editingContact && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-md p-6 space-y-4">
            <h2 className="text-xl font-bold text-slate-900">
              {t('editContact')}
            </h2>
            <Input
              label={t('name')}
              value={editingContact.name}
              onChange={(e) =>
                setEditingContact({ ...editingContact, name: e.target.value })
              }
              required
            />
            <Input
              label={t('email')}
              type="email"
              value={editingContact.email || ''}
              onChange={(e) =>
                setEditingContact({ ...editingContact, email: e.target.value })
              }
            />
            <Input
              label={t('phone')}
              type="tel"
              value={editingContact.phone || ''}
              onChange={(e) =>
                setEditingContact({ ...editingContact, phone: e.target.value })
              }
            />
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                {t('gender')}
              </label>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setEditingContact({ ...editingContact, gender: 'male' })}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border-2 transition-all ${
                    editingContact.gender === 'male'
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                      : 'border-slate-200 hover:border-slate-300 text-slate-600'
                  }`}
                >
                  <User className="w-4 h-4" />
                  {t('male')}
                </button>
                <button
                  type="button"
                  onClick={() => setEditingContact({ ...editingContact, gender: 'female' })}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border-2 transition-all ${
                    editingContact.gender === 'female'
                      ? 'border-pink-600 bg-pink-50 text-pink-700'
                      : 'border-slate-200 hover:border-slate-300 text-slate-600'
                  }`}
                >
                  <User className="w-4 h-4" />
                  {t('female')}
                </button>
              </div>
            </div>
            <div className="flex items-center gap-3 pt-4">
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => setEditingContact(null)}
              >
                {tCommon('cancel')}
              </Button>
              <Button className="flex-1" onClick={handleUpdateContact}>
                {tCommon('save')}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Add Group Modal */}
      {showGroupModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-md p-6 space-y-4">
            <h2 className="text-xl font-bold text-slate-900">
              {t('newGroup')}
            </h2>
            <Input
              label={t('groupName')}
              value={newGroup.name}
              onChange={(e) => setNewGroup({ ...newGroup, name: e.target.value })}
              placeholder={t('groupNamePlaceholder')}
              required
            />
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                {t('color')}
              </label>
              <div className="flex items-center gap-2 flex-wrap">
                {groupColors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setNewGroup({ ...newGroup, color })}
                    className={`w-8 h-8 rounded-full transition-transform hover:scale-110 ${
                      newGroup.color === color ? 'ring-2 ring-offset-2 ring-indigo-600' : ''
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
            <div className="flex items-center gap-3 pt-4">
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => {
                  setShowGroupModal(false);
                  setNewGroup({ name: '', color: groupColors[0] });
                }}
              >
                {tCommon('cancel')}
              </Button>
              <Button className="flex-1" onClick={handleAddGroup}>
                {t('create')}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Import Modal */}
      {showImportModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-md p-6 space-y-4">
            <h2 className="text-xl font-bold text-slate-900">
              {t('importContacts')}
            </h2>
            <p className="text-slate-600 text-sm">
              {t('uploadCsvDescription')}
            </p>
            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-slate-300 rounded-lg cursor-pointer hover:border-indigo-500 transition-colors">
              <Upload className="w-8 h-8 text-slate-400 mb-2" />
              <span className="text-sm text-slate-500">
                {t('clickToSelectCsv')}
              </span>
              <input
                type="file"
                accept=".csv"
                onChange={handleImportCSV}
                className="hidden"
              />
            </label>
            <Button
              variant="secondary"
              className="w-full"
              onClick={() => setShowImportModal(false)}
            >
              {tCommon('cancel')}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
