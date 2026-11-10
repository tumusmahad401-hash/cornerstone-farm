import { useEffect, useMemo, useState } from 'react';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import {
  Activity,
  Beef,
  Bell,
  CalendarDays,
  ChevronDown,
  CircleDollarSign,
  ClipboardList,
  Cloud,
  Download,
  HeartPulse,
  LayoutDashboard,
  Leaf,
  LogOut,
  Menu,
  Milk,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Sprout,
  Stethoscope,
  Users,
  Wheat,
  X,
  ArrowUpRight,
  TrendingUp,
  Image as ImageIcon,
  Upload,
  Trash2,
} from 'lucide-react';

const supabase: SupabaseClient = createClient(
  'https://sofqzmeagqajlwfbwenn.supabase.co',
  'sb_publishable_jqWyc3Wg4y_Mq-85LUgY0g_gmcxEEHX'
);

type Row = Record<string, any>;
type Field = {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  options?: string[];
  placeholder?: string;
};
type Module = {
  key: string;
  title: string;
  table: string;
  icon: any;
  fields: Field[];
  columns: string[];
};

const modules: Module[] = [
  {
    key: 'animals',
    title: 'Livestock',
    table: 'animals',
    icon: Beef,
    columns: ['tag_number', 'name', 'species', 'breed', 'sex', 'status'],
    fields: [
      { name: 'tag_number', label: 'Animal tag / ID', required: true },
      { name: 'name', label: 'Animal name' },
      {
        name: 'species',
        label: 'Species',
        type: 'select',
        options: ['Cattle', 'Goat'],
        required: true,
      },
      { name: 'breed', label: 'Breed', placeholder: 'Friesian, Boer…' },
      {
        name: 'sex',
        label: 'Sex',
        type: 'select',
        options: ['Female', 'Male'],
      },
      { name: 'date_of_birth', label: 'Date of birth', type: 'date' },
      { name: 'weight_kg', label: 'Weight (kg)', type: 'number' },
      {
        name: 'acquisition_type',
        label: 'Acquisition',
        type: 'select',
        options: ['Born on farm', 'Purchased', 'Transferred'],
      },
      { name: 'notes', label: 'Notes' },
    ],
  },
  {
    key: 'milk',
    title: 'Milk production',
    table: 'milk_records',
    icon: Milk,
    columns: ['record_date', 'session', 'litres', 'quality'],
    fields: [
      { name: 'record_date', label: 'Date', type: 'date', required: true },
      {
        name: 'session',
        label: 'Milking session',
        type: 'select',
        options: ['Morning', 'Afternoon', 'Evening'],
      },
      {
        name: 'litres',
        label: 'Milk (litres)',
        type: 'number',
        required: true,
      },
      {
        name: 'quality',
        label: 'Quality',
        type: 'select',
        options: ['Good', 'Fair', 'Rejected'],
      },
      { name: 'notes', label: 'Notes' },
    ],
  },
  {
    key: 'health',
    title: 'Animal health',
    table: 'health_records',
    icon: Stethoscope,
    columns: ['visit_date', 'record_type', 'diagnosis', 'treatment', 'cost'],
    fields: [
      { name: 'visit_date', label: 'Visit date', type: 'date', required: true },
      {
        name: 'record_type',
        label: 'Record type',
        type: 'select',
        options: [
          'Check-up',
          'Vaccination',
          'Treatment',
          'Deworming',
          'Emergency',
        ],
      },
      { name: 'diagnosis', label: 'Diagnosis' },
      { name: 'treatment', label: 'Treatment' },
      { name: 'medication', label: 'Medication' },
      { name: 'veterinarian', label: 'Veterinarian' },
      { name: 'next_visit', label: 'Next visit', type: 'date' },
      { name: 'cost', label: 'Cost (UGX)', type: 'number' },
    ],
  },
  {
    key: 'breeding',
    title: 'Breeding',
    table: 'breeding_records',
    icon: HeartPulse,
    columns: ['breeding_date', 'expected_date', 'outcome', 'offspring_count'],
    fields: [
      { name: 'breeding_date', label: 'Breeding date', type: 'date' },
      { name: 'expected_date', label: 'Expected birth', type: 'date' },
      {
        name: 'outcome',
        label: 'Outcome',
        type: 'select',
        options: ['Pending', 'Successful', 'Unsuccessful', 'Born'],
      },
      { name: 'offspring_count', label: 'Offspring count', type: 'number' },
      { name: 'notes', label: 'Notes' },
    ],
  },
  {
    key: 'feed',
    title: 'Feed & inventory',
    table: 'feed_inventory',
    icon: Wheat,
    columns: ['item_name', 'category', 'quantity', 'unit', 'reorder_level'],
    fields: [
      { name: 'item_name', label: 'Item name', required: true },
      {
        name: 'category',
        label: 'Category',
        type: 'select',
        options: ['Feed', 'Medicine', 'Equipment', 'Other'],
      },
      { name: 'quantity', label: 'Quantity', type: 'number', required: true },
      { name: 'unit', label: 'Unit', placeholder: 'kg, bags, litres…' },
      { name: 'reorder_level', label: 'Reorder level', type: 'number' },
      { name: 'unit_cost', label: 'Unit cost (UGX)', type: 'number' },
      { name: 'supplier', label: 'Supplier' },
    ],
  },
  {
    key: 'finance',
    title: 'Finance',
    table: 'transactions',
    icon: CircleDollarSign,
    columns: [
      'transaction_date',
      'transaction_type',
      'category',
      'description',
      'amount',
    ],
    fields: [      { name: 'transaction_date', label: 'Date', type: 'date', required: true },
      {
        name: 'transaction_type',
        label: 'Type',
        type: 'select',
        options: ['Income', 'Expense'],
        required: true,
      },
      {
        name: 'category',
        label: 'Category',
        type: 'select',
        options: [
          'Milk sales',
          'Livestock sales',
          'Feed',
          'Veterinary',
          'Salaries',
          'Transport',
          'Utilities',
          'Other',
        ],
        required: true,
      },
      { name: 'description', label: 'Description', required: true },
      { name: 'amount', label: 'Amount (UGX)', type: 'number', required: true },
      {
        name: 'payment_method',
        label: 'Payment method',
        type: 'select',
        options: ['Cash', 'Mobile Money', 'Bank', 'Other'],
      },
      { name: 'reference', label: 'Reference' },
    ],
  },
  {
    key: 'sales',
    title: 'Sales',
    table: 'sales',
    icon: ShoppingBag,
    columns: [
      'sale_date',
      'product',
      'quantity',
      'unit',
      'unit_price',
      'total_amount',
      'payment_status',
    ],
    fields: [
      { name: 'sale_date', label: 'Sale date', type: 'date', required: true },
      {
        name: 'product',
        label: 'Product',
        type: 'select',
        options: ['Fresh milk', 'Live cattle', 'Live goat', 'Manure', 'Other'],
        required: true,
      },
      { name: 'quantity', label: 'Quantity', type: 'number', required: true },
      { name: 'unit', label: 'Unit', placeholder: 'litres, head, kg' },
      {
        name: 'unit_price',
        label: 'Unit price (UGX)',
        type: 'number',
        required: true,
      },
      {
        name: 'payment_status',
        label: 'Payment status',
        type: 'select',
        options: ['Paid', 'Pending', 'Partial'],
      },
      { name: 'notes', label: 'Notes' },
    ],
  },
  {
    key: 'staff',
    title: 'Team',
    table: 'staff',
    icon: Users,
    columns: ['full_name', 'role_title', 'phone', 'start_date', 'status'],
    fields: [
      { name: 'full_name', label: 'Full name', required: true },
      { name: 'role_title', label: 'Job title', required: true },
      { name: 'phone', label: 'Phone' },
      { name: 'start_date', label: 'Start date', type: 'date' },
      { name: 'salary', label: 'Monthly salary (UGX)', type: 'number' },
      {
        name: 'status',
        label: 'Status',
        type: 'select',
        options: ['Active', 'Inactive'],
      },
    ],
  },
];

const nav = [
  { key: 'overview', label: 'Overview', icon: LayoutDashboard },
  { key: 'animals', label: 'Livestock', icon: Beef },
  { key: 'milk', label: 'Milk production', icon: Milk },
  { key: 'health', label: 'Animal health', icon: Stethoscope },
  { key: 'breeding', label: 'Breeding', icon: HeartPulse },
  { key: 'feed', label: 'Feed & inventory', icon: Wheat },
  { key: 'finance', label: 'Finance', icon: CircleDollarSign },
  { key: 'sales', label: 'Sales', icon: ShoppingBag },
  { key: 'staff', label: 'Team', icon: Users },
  { key: 'gallery', label: 'Farm gallery', icon: ImageIcon },
];

const today = new Date().toISOString().slice(0, 10);
const money = (v: number) =>
  new Intl.NumberFormat('en-UG', {
    style: 'currency',
    currency: 'UGX',
    maximumFractionDigits: 0,
  }).format(v || 0);
const pretty = (s: string) =>
  s.replaceAll('_', ' ').replace(/\b\w/g, c => c.toUpperCase());

function AuthScreen() {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [busy, setBusy] = useState(false);
  const [resending, setResending] = useState(false);
  const [message, setMessage] = useState('');
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage('');
    try {
      const result =
        mode === 'signup'
          ? await supabase.auth.signUp({
              email: email.trim(),
              password,
              options: {
                data: { full_name: fullName },
                emailRedirectTo: window.location.origin,
              },
            })
          : await supabase.auth.signInWithPassword({
              email: email.trim(),
              password,
            });
      if (result.error) setMessage(result.error.message);
      else if (mode === 'signup' && !result.data.session)
        setMessage('Account created. Check your inbox and use the newest confirmation email to activate your account.');
    } catch {
      setMessage('Could not reach authentication. Check your internet connection and try again.');
    } finally {
      setBusy(false);
    }
  }
  async function resendConfirmation() {
    if (!email.trim()) {
      setMessage('Enter your email address first, then request a new confirmation link.');
      return;
    }
    setResending(true);
    setMessage('');
    try {
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email: email.trim(),
        options: { emailRedirectTo: window.location.origin },
      });
      setMessage(error ? error.message : 'A fresh confirmation link has been requested. Check your inbox and use the newest email.');
    } catch {
      setMessage('Could not request a new confirmation email. Please try again.');
    } finally {
      setResending(false);
    }
  }
  return (
    <div className="auth-shell">
      <div className="auth-art">
        <div className="brand brand-light">
          <span className="brand-mark">
            <Sprout size={22} />
          </span>
          <span>
            cornerstone<span className="brand-sub">INTEGRATED FARM</span>
          </span>
        </div>
        <div className="auth-art-copy">
          <span className="eyebrow">FARM MANAGEMENT, MADE CLEAR</span>
          <h1>
            Grow with
            <br />
            <em>confidence.</em>
          </h1>
          <p>One place for your animals, dairy, people and farm finances.</p>
          <div className="art-tags">
            <span>Livestock</span>
            <span>Dairy</span>
            <span>Farm operations</span>
          </div>
        </div>        <div className="auth-art-footer">A HADTECH farm operations product</div>
      </div>
      <div className="auth-panel">
        <form className="auth-form" onSubmit={submit}>
          <div className="mobile-brand brand">
            <span className="brand-mark">
              <Sprout size={22} />
            </span>
            <span>
              cornerstone<span className="brand-sub">INTEGRATED FARM</span>
            </span>
          </div>
          <span className="eyebrow">WELCOME TO YOUR FARM HQ</span>
          <h2>{mode === 'signin' ? 'Welcome back' : 'Create your account'}</h2>
          <p className="muted">
            {mode === 'signin'
              ? 'Sign in to continue managing your farm.'
              : 'Set up your secure farm workspace.'}
          </p>
          {mode === 'signup' && (
            <label>
              Full name
              <input
                required
                value={fullName}
                onChange={e => setFullName(e.target.value)}
                placeholder="Your name"
              />
            </label>
          )}
          <label>
            Email address
            <input
              required
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </label>
          <label>
            Password
            <input
              required
              minLength={6}
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="At least 6 characters"
            />
          </label>
          {message && <div className="notice">{message}</div>}
          <button className="primary-btn full" disabled={busy}>
            {busy
              ? 'Please wait…'
              : mode === 'signin'
                ? 'Sign in'
                : 'Create account'}
          </button>
          <p className="auth-switch">
            {mode === 'signin'
              ? 'New to Cornerstone?'
              : 'Already have an account?'}{' '}
            <button
              type="button"
              className="text-btn"
              onClick={() => {
                setMode(mode === 'signin' ? 'signup' : 'signin');
                setMessage('');
              }}
            >
              {mode === 'signin' ? 'Create account' : 'Sign in'}
            </button>
          </p>
          {mode === 'signin' && (
            <button
              type="button"
              className="text-btn"
              disabled={resending}
              onClick={resendConfirmation}
            >
              {resending ? 'Requesting link…' : 'Resend confirmation email'}
            </button>
          )}
          <p className="auth-privacy">
            <ShieldCheck size={14} /> Secure access protected by Supabase
            authentication
          </p>
        </form>
      </div>
    </div>
  );
}

function App() {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [farm, setFarm] = useState<Row | null>(null);
  const [active, setActive] = useState('overview');
  const [records, setRecords] = useState<Record<string, Row[]>>({});
  const [allAnimals, setAllAnimals] = useState<Row[]>([]);
  const [modal, setModal] = useState(false);
  const [search, setSearch] = useState('');
  const [sidebar, setSidebar] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [farmName, setFarmName] = useState('Cornerstone Integrated Farm');
  const [farmLocation, setFarmLocation] = useState('Uganda');
  const [profile, setProfile] = useState<Row | null>(null);
  const [galleryRows, setGalleryRows] = useState<Row[]>([]);
  const [galleryCategory, setGalleryCategory] = useState('general');
  const [galleryCaption, setGalleryCaption] = useState('');
  const [galleryBusy, setGalleryBusy] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session?.user) {
      setFarm(null);
      return;
    }
    (async () => {
      const [{ data: farms }, { data: prof }] = await Promise.all([
        supabase
          .from('farms')
          .select('*')
          .order('created_at', { ascending: true })
          .limit(1),
        supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .maybeSingle(),
      ]);
      setProfile(prof);
      if (farms?.[0]) setFarm(farms[0]);
      else setFarm(null);
    })();
  }, [session]);

  async function createFarm(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError('');
    const { data, error: insertError } = await supabase
      .from('farms')
      .insert({
        name: farmName,
        location: farmLocation,
        owner_id: session.user.id,
        currency: 'UGX',
      })
      .select()
      .single();
    if (insertError) {
      setError(insertError.message);
      setSaving(false);
      return;
    }
    const { error: memberError } = await supabase
      .from('farm_members')
      .insert({ farm_id: data.id, user_id: session.user.id, role: 'owner' });
    if (memberError) {
      setError(memberError.message);
      setSaving(false);
      return;
    }
    setFarm(data);
    setSaving(false);
  }

  async function refreshGallery() {
    if (!farm) return;
    const { data } = await supabase.from('farm_images').select('*').eq('farm_id', farm.id).order('created_at', { ascending: false });
    setGalleryRows(data || []);
  }

  async function uploadPrivateImage(file: File, folder: string) {
    if (!farm || !session?.user) throw new Error('Sign in and select a farm first.');
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) throw new Error('Choose a JPG, PNG or WebP image.');
    if (file.size > 5 * 1024 * 1024) throw new Error('Image must be 5 MB or smaller.');
    const extension = file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'jpg';
    const path = `${farm.id}/${folder}/${crypto.randomUUID()}.${extension}`;
    const { error: uploadError } = await supabase.storage.from('farm-private-images').upload(path, file, { contentType: file.type, upsert: false });
    if (uploadError) throw uploadError;
    return path;
  }

  async function refresh() {
    if (!farm) return;
    const keys = modules.map(m => m.key);
    const results = await Promise.all(
      modules.map(m =>
        supabase
          .from(m.table)
          .select('*')
          .eq('farm_id', farm.id)
          .order(
            m.table === 'animals'
              ? 'created_at'
              : m.table === 'milk_records'
                ? 'record_date'
                : m.table === 'transactions'
                  ? 'transaction_date'
                  : 'created_at',
            { ascending: false }
          )
          .limit(250)
      )
    );
    const next: Record<string, Row[]> = {};
    results.forEach((r, i) => {      next[keys[i]] = r.data || [];
    });
    setRecords(next);
    setAllAnimals(next.animals || []);
  }
  useEffect(() => {
    if (farm) { refresh(); refreshGallery(); }
  }, [farm]);

  const currentModule = modules.find(m => m.key === active);
  const visibleRows = useMemo(() => {
    const rows = records[active] || [];
    if (!search.trim()) return rows;
    return rows.filter(r =>
      Object.values(r).some(v =>
        String(v ?? '')
          .toLowerCase()
          .includes(search.toLowerCase())
      )
    );
  }, [records, active, search]);

  const totals = useMemo(() => {
    const animals = records.animals || [],
      milk = records.milk || [],
      tx = records.finance || [],
      stock = records.feed || [];
    const income = tx
      .filter(r => r.transaction_type === 'Income')
      .reduce((s, r) => s + Number(r.amount || 0), 0);
    const expenses = tx
      .filter(r => r.transaction_type === 'Expense')
      .reduce((s, r) => s + Number(r.amount || 0), 0);
    const thisMonth = new Date().toISOString().slice(0, 7);
    const litres = milk
      .filter(r => String(r.record_date).startsWith(thisMonth))
      .reduce((s, r) => s + Number(r.litres || 0), 0);
    return {
      cattle: animals.filter(
        a => a.species === 'Cattle' && a.status === 'Active'
      ).length,
      goats: animals.filter(a => a.species === 'Goat' && a.status === 'Active')
        .length,
      litres,
      income,
      expenses,
      net: income - expenses,
      low: stock.filter(s => Number(s.quantity) <= Number(s.reorder_level))
        .length,
    };
  }, [records]);

  async function addRecord(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!currentModule || !farm) return;
    setSaving(true);
    setError('');
    const form = new FormData(e.currentTarget);
    const payload: Row = { farm_id: farm.id };
    currentModule.fields.forEach(f => {
      const raw = String(form.get(f.name) || '').trim();
      if (raw !== '') payload[f.name] = f.type === 'number' ? Number(raw) : raw;
    });
    if (['milk', 'health'].includes(active) && allAnimals.length) {
      const animal = String(form.get('animal_id') || '');
      if (animal) payload.animal_id = animal;
    }
    if (active === 'milk') payload.recorded_by = session.user.id;
    if (active === 'finance') payload.created_by = session.user.id;
    const imageFile = form.get('record_image');
    const { data: inserted, error: insertError } = await supabase
      .from(currentModule.table)
      .insert(payload)
      .select('id')
      .single();
    if (insertError) {
      setError(insertError.message);
      setSaving(false);
      return;
    }
    if (imageFile instanceof File && imageFile.size > 0 && ['animals', 'health'].includes(active)) {
      try {
        const path = await uploadPrivateImage(imageFile, active);
        const { error: pathError } = await supabase.from(currentModule.table).update({ photo_path: path }).eq('id', inserted.id).eq('farm_id', farm.id);
        if (pathError) throw pathError;
      } catch (imageError: any) {
        setError(`Record saved, but its image could not be attached: ${imageError.message || 'Upload failed'}`);
        setSaving(false);
        await refresh();
        return;
      }
    }
    setSaving(false);
    setModal(false);
    await refresh();
  }

  async function uploadGalleryImage(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const file = (new FormData(form).get('gallery_image')) as File;
    if (!file || !file.size) { setError('Choose an image to upload.'); return; }
    setGalleryBusy(true); setError('');
    try {
      const path = await uploadPrivateImage(file, 'gallery');
      const { error: rowError } = await supabase.from('farm_images').insert({ farm_id: farm.id, category: galleryCategory, file_path: path, caption: galleryCaption.trim() || null, created_by: session.user.id });
      if (rowError) { await supabase.storage.from('farm-private-images').remove([path]); throw rowError; }
      setGalleryCaption(''); form.reset(); await refreshGallery();
    } catch (uploadError: any) { setError(uploadError.message || 'Image upload failed.'); }
    finally { setGalleryBusy(false); }
  }

  async function deleteGalleryImage(item: Row) {
    if (!window.confirm('Delete this image permanently?')) return;
    const { error: rowError } = await supabase.from('farm_images').delete().eq('id', item.id).eq('farm_id', farm.id);
    if (rowError) { setError(rowError.message); return; }
    await supabase.storage.from('farm-private-images').remove([item.file_path]);
    await refreshGallery();
  }

  async function updateFarmPhoto(file?: File) {
    if (!file) return;
    setSaving(true); setError('');
    try {
      const path = await uploadPrivateImage(file, 'profile');
      const { error: updateError } = await supabase.from('farms').update({ photo_path: path }).eq('id', farm.id);
      if (updateError) throw updateError;
      setFarm({ ...farm, photo_path: path });
    } catch (photoError: any) { setError(photoError.message || 'Could not upload farm photo.'); }
    finally { setSaving(false); }
  }

  if (loading)
    return (
      <div className="loading-screen">
        <span className="brand-mark">
          <Sprout />
        </span>
        <p>Preparing your farm workspace…</p>
      </div>
    );
  if (!session) return <AuthScreen />;
  if (!farm)
    return (
      <div className="setup-shell">
        <div className="setup-card">
          <div className="brand">
            <span className="brand-mark">
              <Sprout />
            </span>
            <span>
              cornerstone<span className="brand-sub">INTEGRATED FARM</span>
            </span>
          </div>
          <div className="setup-icon">
            <Leaf size={28} />
          </div>
          <span className="eyebrow">LET'S GET STARTED</span>
          <h1>Set up your farm</h1>
          <p className="muted">
            Create your farm workspace. You can invite your team after setup.
          </p>
          <form onSubmit={createFarm}>
            <label>
              Farm name
              <input
                value={farmName}
                onChange={e => setFarmName(e.target.value)}
                required
              />
            </label>
            <label>
              Location
              <input
                value={farmLocation}
                onChange={e => setFarmLocation(e.target.value)}
                required
              />
            </label>
            {error && <div className="notice">{error}</div>}
            <button className="primary-btn full" disabled={saving}>
              {saving ? 'Creating workspace…' : 'Create farm workspace'}
            </button>
          </form>
          <button
            className="text-btn signout-setup"
            onClick={() => supabase.auth.signOut()}
          >
            Sign out
          </button>
        </div>
      </div>
    );

  const selectedNav = nav.find(n => n.key === active);
  const title = currentModule?.title || 'Farm overview';
  return (
    <div className="app-shell">
      <aside className={'sidebar ' + (sidebar ? 'sidebar-open' : '')}>
        <div className="brand">
          <span className="brand-mark">
            <Sprout size={22} />
          </span>
          <span>
            cornerstone<span className="brand-sub">INTEGRATED FARM</span>
          </span>
          <button className="mobile-close" onClick={() => setSidebar(false)}>
            <X />
          </button>
        </div>
        <div className="farm-switch">
          <div className="farm-avatar">{farm.photo_path ? <PrivateImage path={farm.photo_path} alt="Farm" /> : 'C'}</div>
          <div>
            <strong>{farm.name}</strong>
            <small>{farm.location || 'Uganda'} · UGX</small>
          </div>
          <ChevronDown size={15} />
        </div>
        <div className="nav-label">WORKSPACE</div>
        <nav>
          {nav.map(n => (
            <button
              key={n.key}
              className={'nav-item ' + (active === n.key ? 'active' : '')}
              onClick={() => {
                setActive(n.key);
                setSearch('');
                setSidebar(false);
              }}
            >
              <n.icon size={18} />
              <span>{n.label}</span>
              {n.key === 'feed' && totals.low > 0 && <i className="nav-dot" />}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">
              <Cloud size={18} />
            </div>
            <strong>Your farm, in sync</strong>
            <p>Records are securely saved to your cloud workspace.</p>
            <span>
              <span className="online-dot" /> All systems operational
            </span>
          </div>
          <button className="nav-item" onClick={() => setActive('settings')}>
            <Settings size={18} />
            <span>Settings</span>          </button>
          <div className="user-chip">
            <div className="user-avatar">
              {(profile?.full_name || session.user.email || 'U')
                .slice(0, 1)
                .toUpperCase()}
            </div>
            <div className="user-meta">
              <strong>{profile?.full_name || 'Farm owner'}</strong>
              <small>{session.user.email}</small>
            </div>
            <button title="Sign out" onClick={() => supabase.auth.signOut()}>
              <LogOut size={17} />
            </button>
          </div>
        </div>
      </aside>
      {sidebar && (
        <button
          className="scrim"
          onClick={() => setSidebar(false)}
          aria-label="Close navigation"
        />
      )}
      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="menu-btn" onClick={() => setSidebar(true)}>
              <Menu />
            </button>
            <div className="breadcrumb">
              Workspace <span>/</span>{' '}
              <strong>{selectedNav?.label || 'Settings'}</strong>
            </div>
          </div>
          <div className="topbar-right">
            <div className="date-chip">
              <CalendarDays size={15} />
              {new Date().toLocaleDateString('en-UG', {
                weekday: 'short',
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })}
            </div>
            <button className="icon-btn" title="Notifications">
              <Bell size={18} />
              <i />
            </button>
            <div className="top-avatar">
              {(profile?.full_name || session.user.email || 'U')
                .slice(0, 1)
                .toUpperCase()}
            </div>
          </div>
        </header>
        <div className="content">
          {active === 'overview' ? (
            <>
              <div className="welcome-row">
                <div>
                  <span className="eyebrow">
                    FARM OPERATIONS /{' '}
                    {new Date()
                      .toLocaleDateString('en-UG', {
                        month: 'long',
                        year: 'numeric',
                      })
                      .toUpperCase()}
                  </span>
                  <h1>
                    Good day, {profile?.full_name?.split(' ')[0] || 'there'}{' '}
                    <span className="wave">✳</span>
                  </h1>
                  <p className="muted">
                    Here's what's happening across {farm.name}.
                  </p>
                </div>
                <button className="primary-btn" onClick={() => setModal(true)}>
                  <Plus size={17} /> Quick entry
                </button>
              </div>
              <div className="stat-grid">
                <Stat
                  icon={Beef}
                  label="Active cattle"
                  value={totals.cattle}
                  note="Friesian & other breeds"
                  tone="green"
                />
                <Stat
                  icon={Leaf}
                  label="Active goats"
                  value={totals.goats}
                  note="Boer & other breeds"
                  tone="amber"
                />
                <Stat
                  icon={Milk}
                  label="Milk this month"
                  value={totals.litres.toLocaleString() + ' L'}
                  note="Recorded production"
                  tone="blue"
                />
                <Stat
                  icon={TrendingUp}
                  label="Net cash flow"
                  value={money(totals.net)}
                  note="Income less expenses"
                  tone="purple"
                />
              </div>
              <div className="dashboard-grid">
                <section className="panel production-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Milk production</h3>
                      <p>Daily recorded collection · litres</p>
                    </div>
                    <button
                      className="subtle-btn"
                      onClick={() => setActive('milk')}
                    >
                      View records <ArrowUpRight size={14} />
                    </button>
                  </div>
                  <MilkChart rows={records.milk || []} />
                  <div className="chart-foot">
                    <span>
                      <i className="legend-dot" /> Daily litres
                    </span>
                    <strong>
                      {totals.litres.toLocaleString()} L{' '}
                      <small>this month</small>
                    </strong>
                  </div>
                </section>
                <section className="panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Farm snapshot</h3>
                      <p>Current operational indicators</p>
                    </div>
                    <Activity size={18} className="muted-icon" />
                  </div>
                  <div className="snapshot-list">
                    <Snapshot
                      label="Livestock registered"
                      value={(records.animals || []).length}
                    />
                    <Snapshot
                      label="Health records"
                      value={(records.health || []).length}
                    />
                    <Snapshot
                      label="Breeding records"
                      value={(records.breeding || []).length}
                    />
                    <Snapshot
                      label="Team members"
                      value={(records.staff || []).length}
                    />
                    <Snapshot
                      label="Low stock alerts"
                      value={totals.low}
                      alert={totals.low > 0}
                    />
                  </div>
                </section>
              </div>
              <div className="dashboard-grid lower-grid">
                <section className="panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Recent livestock</h3>
                      <p>Latest animal registrations</p>
                    </div>
                    <button
                      className="subtle-btn"
                      onClick={() => setActive('animals')}
                    >
                      View all <ArrowUpRight size={14} />
                    </button>
                  </div>
                  <div className="mini-table">
                    {(records.animals || []).slice(0, 5).map(a => (
                      <div className="mini-row" key={a.id}>
                        <div className="animal-avatar">
                          {a.species === 'Goat' ? (
                            <Leaf size={17} />
                          ) : (
                            <Beef size={17} />
                          )}
                        </div>
                        <div className="mini-main">
                          <strong>{a.name || a.tag_number}</strong>
                          <small>
                            {a.tag_number} · {a.breed || a.species}
                          </small>
                        </div>                        <span
                          className={
                            'status ' +
                            (a.status === 'Active' ? 'good' : 'neutral')
                          }
                        >
                          {a.status}
                        </span>
                      </div>
                    ))}
                    {!(records.animals || []).length && (
                      <EmptySmall text="No animals registered yet. Add your first animal to begin." />
                    )}
                  </div>
                </section>
                <section className="panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Recent transactions</h3>
                      <p>Income and expenditure</p>
                    </div>
                    <button
                      className="subtle-btn"
                      onClick={() => setActive('finance')}
                    >
                      View ledger <ArrowUpRight size={14} />
                    </button>
                  </div>
                  <div className="mini-table">
                    {(records.finance || []).slice(0, 5).map(t => (
                      <div className="mini-row" key={t.id}>
                        <div
                          className={
                            'transaction-icon ' +
                            (t.transaction_type === 'Income'
                              ? 'income'
                              : 'expense')
                          }
                        >
                          {t.transaction_type === 'Income' ? (
                            <TrendingUp size={16} />
                          ) : (
                            <CircleDollarSign size={16} />
                          )}
                        </div>
                        <div className="mini-main">
                          <strong>{t.description}</strong>
                          <small>
                            {t.category} · {t.transaction_date}
                          </small>
                        </div>
                        <strong
                          className={
                            t.transaction_type === 'Income'
                              ? 'positive'
                              : 'negative'
                          }
                        >
                          {t.transaction_type === 'Income' ? '+' : '−'}
                          {money(t.amount)}
                        </strong>
                      </div>
                    ))}
                    {!(records.finance || []).length && (
                      <EmptySmall text="Your income and expenses will appear here." />
                    )}
                  </div>
                </section>
              </div>
              <div className="quick-links">
                <button
                  onClick={() => {
                    setActive('animals');
                    setModal(true);
                  }}
                >
                  <Beef /> Register livestock <Plus />
                </button>
                <button
                  onClick={() => {
                    setActive('milk');
                    setModal(true);
                  }}
                >
                  <Milk /> Record milk <Plus />
                </button>
                <button
                  onClick={() => {
                    setActive('finance');
                    setModal(true);
                  }}
                >
                  <CircleDollarSign /> Add transaction <Plus />
                </button>
                <button
                  onClick={() => {
                    setActive('health');
                    setModal(true);
                  }}
                >
                  <Stethoscope /> Log health visit <Plus />
                </button>
              </div>
            </>
          ) : active === 'gallery' ? (
            <>
              <div className="page-heading"><div><span className="eyebrow">FARM MEDIA</span><h1>Farm gallery</h1><p className="muted">Private photos for livestock, veterinary care, facilities and farm activities.</p></div></div>
              <section className="panel gallery-upload-panel">
                <form onSubmit={uploadGalleryImage} className="gallery-upload-form">
                  <label>Choose image<input name="gallery_image" type="file" accept="image/jpeg,image/png,image/webp" required /></label>
                  <label>Category<select value={galleryCategory} onChange={e => setGalleryCategory(e.target.value)}><option value="general">General</option><option value="livestock">Livestock</option><option value="veterinary">Veterinary</option><option value="facilities">Facilities</option><option value="equipment">Equipment</option><option value="crops">Crops</option></select></label>
                  <label>Caption (optional)<input value={galleryCaption} onChange={e => setGalleryCaption(e.target.value)} placeholder="Describe this photo" /></label>
                  <button className="primary-btn" disabled={galleryBusy}><Upload size={16}/>{galleryBusy ? 'Uploading…' : 'Upload photo'}</button>
                </form>
                <p className="muted">JPG, PNG or WebP · Maximum 5 MB · Private to your farm members</p>
                {error && <div className="notice">{error}</div>}
              </section>
              <div className="gallery-grid">{galleryRows.map(item => <article className="gallery-card" key={item.id}><PrivateImage path={item.file_path} alt={item.caption || item.category}/><div className="gallery-card-meta"><span className="status good">{pretty(item.category)}</span><button className="icon-btn" title="Delete image" onClick={() => deleteGalleryImage(item)}><Trash2 size={15}/></button><p>{item.caption || 'No caption'}</p><small>{new Date(item.created_at).toLocaleDateString('en-UG')}</small></div></article>)}</div>
              {!galleryRows.length && <div className="empty-state"><div className="empty-icon"><ImageIcon size={25}/></div><h3>Your gallery is empty</h3><p>Upload your first farm photo above.</p></div>}
            </>
          ) : active === 'settings' ? (
            <>
              <div className="page-heading">
                <div>
                  <span className="eyebrow">WORKSPACE</span>
                  <h1>Settings</h1>
                  <p className="muted">
                    Manage your farm workspace and account.
                  </p>
                </div>
              </div>
              <div className="settings-grid">
                <section className="panel settings-panel">
                  <h3>Farm profile</h3>
                  <div className="farm-profile-photo">{farm.photo_path ? <PrivateImage path={farm.photo_path} alt="Farm profile"/> : <ImageIcon size={26}/>}<label className="outline-btn"><Upload size={15}/> {farm.photo_path ? 'Change photo' : 'Upload farm photo'}<input type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={e => updateFarmPhoto(e.target.files?.[0])}/></label></div>
                  <p className="muted">
                    Your workspace details and reporting currency.
                  </p>
                  <label>
                    Farm name
                    <input
                      value={farm.name}
                      onChange={e => setFarm({ ...farm, name: e.target.value })}
                    />
                  </label>
                  <label>
                    Location
                    <input
                      value={farm.location || ''}
                      onChange={e =>
                        setFarm({ ...farm, location: e.target.value })
                      }
                    />
                  </label>
                  <label>
                    Currency
                    <input value="UGX · Ugandan Shilling" disabled />
                  </label>
                  <button
                    className="primary-btn"
                    onClick={async () => {
                      const { error: e } = await supabase
                        .from('farms')
                        .update({ name: farm.name, location: farm.location })
                        .eq('id', farm.id);
                      setError(e?.message || 'Farm details saved.');
                    }}
                  >
                    Save changes
                  </button>
                  {error && <p className="muted">{error}</p>}
                </section>
                <section className="panel settings-panel">
                  <h3>Account & security</h3>
                  <p className="muted">{session.user.email}</p>
                  <div className="security-note">
                    <ShieldCheck />
                    <div>
                      <strong>Protected farm data</strong>
                      <p>
                        Records are scoped to your farm and protected with
                        database row-level security.
                      </p>
                    </div>
                  </div>
                  <button
                    className="outline-btn"
                    onClick={() => supabase.auth.signOut()}
                  >
                    <LogOut size={16} /> Sign out
                  </button>
                </section>
              </div>
            </>
          ) : (
            <>
              <div className="page-heading">
                <div>
                  <span className="eyebrow">FARM OPERATIONS</span>
                  <h1>{title}</h1>
                  <p className="muted">{moduleDescription(active)}</p>
                </div>
                <button className="primary-btn" onClick={() => setModal(true)}>
                  <Plus size={17} /> Add{' '}
                  {active === 'animals'
                    ? 'animal'
                    : active === 'milk'
                      ? 'milk record'
                      : active === 'health'
                        ? 'health record'
                        : active === 'feed'
                          ? 'inventory item'
                          : active === 'finance'
                            ? 'transaction'
                            : active === 'sales'
                              ? 'sale'
                              : active === 'staff'                                ? 'team member'
                                : 'breeding record'}
                </button>
              </div>
              <div className="list-toolbar">
                <div className="search-box">
                  <Search size={17} />
                  <input
                    placeholder={'Search ' + title.toLowerCase() + '…'}
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                  />
                </div>
                <button className="outline-btn" onClick={refresh}>
                  <Activity size={16} /> Refresh
                </button>
                <button
                  className="outline-btn"
                  onClick={() => exportCSV(visibleRows, title)}
                >
                  <Download size={16} /> Export CSV
                </button>
              </div>
              <section className="panel data-panel">
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        {(['animals', 'health'].includes(active) ? ['photo', ...(currentModule?.columns || [])] : (currentModule?.columns || [])).map(c => (
                          <th key={c}>{c === 'photo' ? 'Photo' : pretty(c)}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {visibleRows.map(r => (
                        <tr key={r.id}>
                          {(['animals', 'health'].includes(active) ? ['photo', ...(currentModule?.columns || [])] : (currentModule?.columns || [])).map(c => (
                            <td key={c}>
                              {c === 'photo' ? (r.photo_path ? <PrivateImage path={r.photo_path} alt="Record attachment"/> : '—') : c === 'amount' ||
                              c === 'unit_price' ||
                              c === 'total_amount' ||
                              c === 'cost' ? (
                                money(Number(r[c]))
                              ) : c === 'litres' ? (
                                Number(r[c]).toLocaleString() + ' L'
                              ) : c === 'status' ? (
                                <span className="status good">{r[c]}</span>
                              ) : (
                                String(r[c] ?? '—')
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {!visibleRows.length && (
                    <div className="empty-state">
                      <div className="empty-icon">
                        <ClipboardList size={25} />
                      </div>
                      <h3>No records yet</h3>
                      <p>
                        {search
                          ? 'No records match your search.'
                          : 'Start building your farm records by adding your first entry.'}
                      </p>
                      {!search && (
                        <button
                          className="primary-btn"
                          onClick={() => setModal(true)}
                        >
                          <Plus size={16} /> Add first record
                        </button>
                      )}
                    </div>
                  )}
                </div>
                <div className="table-footer">
                  <span>
                    Showing {visibleRows.length} of{' '}
                    {(records[active] || []).length} records
                  </span>
                  <span>Saved securely · UGX</span>
                </div>
              </section>
            </>
          )}
          <footer className="app-footer">
            <span>
              © {new Date().getFullYear()} Cornerstone Integrated Farm
            </span>
            <span>
              Powered by <strong>HADTECH</strong>
            </span>
          </footer>
        </div>
      </main>
      {modal && currentModule && (
        <div
          className="modal-backdrop"
          onMouseDown={e => {
            if (e.target === e.currentTarget) setModal(false);
          }}
        >
          <div className="modal-card">
            <div className="modal-head">
              <div>
                <span className="eyebrow">NEW FARM RECORD</span>
                <h2>Add {currentModule.title.toLowerCase()}</h2>
              </div>
              <button className="icon-btn" onClick={() => setModal(false)}>
                <X />
              </button>
            </div>
            <form onSubmit={addRecord}>
              <div className="form-grid">
                {(active === 'milk' || active === 'health') && (
                  <label className="span-two">
                    Animal (optional)
                    <select name="animal_id">
                      <option value="">Select animal</option>
                      {allAnimals.map(a => (
                        <option key={a.id} value={a.id}>
                          {a.tag_number} · {a.name || a.species}
                        </option>
                      ))}
                    </select>
                  </label>
                )}
                {currentModule.fields.map(f => (
                  <label
                    key={f.name}
                    className={f.name === 'notes' ? 'span-two' : ''}
                  >
                    {f.label}
                    {f.type === 'select' ? (
                      <select
                        name={f.name}
                        defaultValue={f.options?.[0]}
                        required={f.required}
                      >
                        {f.options?.map(o => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    ) : (
                      <input
                        name={f.name}
                        type={f.type || 'text'}
                        required={f.required}
                        placeholder={f.placeholder}
                        defaultValue={
                          f.type === 'date'
                            ? f.name.includes('date')
                              ? today
                              : ''
                            : undefined
                        }
                        step={f.type === 'number' ? 'any' : undefined}
                      />
                    )}
                  </label>
                ))}
              </div>
              {['animals', 'health'].includes(active) && <label className="record-image-field span-two">Photo attachment (optional)<input name="record_image" type="file" accept="image/jpeg,image/png,image/webp" /><small>JPG, PNG or WebP · Maximum 5 MB</small></label>}
              {error && <div className="notice">{error}</div>}
              <div className="modal-actions">
                <button
                  type="button"
                  className="outline-btn"
                  onClick={() => setModal(false)}
                >
                  Cancel
                </button>
                <button className="primary-btn" disabled={saving}>
                  {saving ? 'Saving…' : 'Save record'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function PrivateImage({ path, alt }: { path: string; alt: string }) {
  const [url, setUrl] = useState('');
  useEffect(() => {
    let alive = true;
    supabase.storage.from('farm-private-images').createSignedUrl(path, 60 * 60)
      .then(({ data, error }) => { if (alive && !error) setUrl(data.signedUrl); });
    return () => { alive = false; };
  }, [path]);
  return url ? <img src={url} alt={alt} loading="lazy"/> : <div className="private-image-loading"><ImageIcon size={18}/></div>;
}

function Stat({
  icon: Icon,
  label,
  value,
  note,
  tone,
}: {
  icon: any;
  label: string;
  value: any;
  note: string;
  tone: string;
}) {
  return (    <div className="stat-card">
      <div className={'stat-icon ' + tone}>
        <Icon size={19} />
      </div>
      <span className="stat-label">{label}</span>
      <strong className="stat-value">{value}</strong>
      <small>{note}</small>
    </div>
  );
}
function Snapshot({
  label,
  value,
  alert = false,
}: {
  label: string;
  value: number;
  alert?: boolean;
}) {
  return (
    <div className="snapshot-row">
      <span>{label}</span>
      <strong className={alert ? 'warning-text' : ''}>{value}</strong>
    </div>
  );
}
function EmptySmall({ text }: { text: string }) {
  return <div className="empty-small">{text}</div>;
}
function MilkChart({ rows }: { rows: Row[] }) {
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return d.toISOString().slice(0, 10);
  });
  const values = days.map(day =>
    rows
      .filter(r => r.record_date === day)
      .reduce((s, r) => s + Number(r.litres || 0), 0)
  );
  const max = Math.max(10, ...values);
  return (
    <div className="bar-chart">
      {values.map((v, i) => (
        <div className="bar-col" key={days[i]}>
          <div className="bar-value">{v ? Math.round(v) : ''}</div>
          <div className="bar-track">
            <div
              className="bar-fill"
              style={{ height: (v / max) * 100 + '%' }}
            />
          </div>
          <span>
            {new Date(days[i] + 'T12:00:00').toLocaleDateString('en-UG', {
              weekday: 'short',
            })}
          </span>
        </div>
      ))}
    </div>
  );
}
function moduleDescription(k: string) {
  return (
    (
      {
        animals:
          'Track your Friesian cattle, Boer goats and every animal across the farm.',
        milk: 'Record daily milk collection, sessions and quality checks.',
        health:
          'Keep veterinary visits, vaccinations and treatment history together.',
        breeding:
          'Follow breeding activity, expected births and offspring outcomes.',
        feed: 'Monitor feed, medicine and equipment stock levels.',
        finance: 'Keep a clear record of farm income and expenditure.',
        sales: 'Record farm products, quantities, pricing and payment status.',
        staff: 'Manage your farm team and staff records.',
      } as Record<string, string>
    )[k] || 'Manage your farm operations.'
  );
}
function exportCSV(rows: Row[], name: string) {
  if (!rows.length) return;
  const keys = Object.keys(rows[0]).filter(k => !['id', 'farm_id'].includes(k));
  const csv = [
    keys.join(','),
    ...rows.map(r => keys.map(k => JSON.stringify(r[k] ?? '')).join(',')),
  ].join('\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
  a.download = name.toLowerCase().replaceAll(' ', '-') + '.csv';
  a.click();
  URL.revokeObjectURL(a.href);
}

export default App;
